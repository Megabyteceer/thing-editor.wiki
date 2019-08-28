// eslint-disable-next-line no-undef
let fs = require('fs');
// eslint-disable-next-line no-undef
let path = require('path');


let files = fs.readFileSync('pages-order.txt', 'utf8');
files = files.split('\n').filter(f => f);
let i = 0;

let duplicates = {};

let replacerNextPage = /\[Следующая страница ->\]\(.*\)/gm;
let replacerPrevPage = /\[<- Предыдущая страница\]\(.*\)/gm;

let linksFinder = /\[([^\]]*)\]\(([^\)]*)\)/gm;
const links = {};


const excludes = {
	'подробнее': true

for(let f of files) {
	let content = fs.readFileSync(f, 'utf8');

	let m;
	linksFinder.lastIndex = 0;
	while ((m = linksFinder.exec(content)) !== null) {
		// This is necessary to avoid infinite loops with zero-width matches
		if (m.index === linksFinder.lastIndex) {
			linksFinder.lastIndex++;
		}
		
		let text = m[1].toLowerCase();
		let link = m[2];

		if(!links[text]) {
			links[text] = link;
		}
	}
}


for(let f of files) {
	let srcContent = fs.readFileSync(f, 'utf8');
	let content = srcContent;
	let nextFileName = files[i + 1];
	let prevFileName = files[i - 1];

	if(duplicates[f]) {
		throw new Error('pages-order.txt has duplicate entry: ' + f);
	}
	duplicates[f] = true;

	if(content.indexOf('Связанные темы') < 0) {
		console.warn('no related link for: ' + f);
	}

	content = replaceLink(f, replacerNextPage, content, 'Следующая страница ->', nextFileName);
	content = replaceLink(f, replacerPrevPage, content, '<- Предыдущая страница', prevFileName);
	linksFinder.lastIndex = 0;
	content = content.toString().replace(linksFinder, (substr, m1, m2, offset) => {	
		
		let text = m1;
		let link = m2;
		if((text !== '<- Предыдущая страница') && 
		(text !== 'Следующая страница ->') &&
		(text.indexOf('!') < 0) &&
		(content[offset -1] !== '!')) {
			

			let existsLink = links[text.toLowerCase()];

			if(link) {
				if(existsLink && (link !== existsLink)) {
					console.warn( f + ' TEXT: ' + text + '  LINK: ' + link + '  EXISTS: ' + existsLink);
				}
			} else {
				if(existsLink) {
					link = existsLink;
				}
			}
		}

		return '[' + text + '](' + link + ')';
	});


	if(content !== srcContent) {
		fs.writeFileSync(f, content, 'utf8');
	}
	i++;
}


function replaceLink(f, replacer, content, linkText, filename) {
	if(filename) {
		filename = path.basename(filename, '.md');
		if(!content.match(replacer)) {
			console.warn('no next page for ' + f);
		} else if(content.match(replacer).length > 1) {
			console.warn('next page defined twice in ' + f);
		} else {
			content = content.replace(replacer, '[' + linkText + '](' + filename + ')');
		}
	}
	return content;

}

console.log('done');