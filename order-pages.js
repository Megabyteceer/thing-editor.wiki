// eslint-disable-next-line no-undef
let fs = require('fs');
// eslint-disable-next-line no-undef
let path = require('path');


let files = fs.readFileSync('pages-order.txt', 'utf8');
files = files.split('\n').filter(f => f);
let i = 0;

let dublicates = {};

let replacerNextPage = /\[Следующая страница ->\]\(.*\)/gm;
let replacerPrevPage = /\[<- Предыдущая страница\]\(.*\)/gm;

for(let f of files) {
	let content = fs.readFileSync(f, 'utf8');
	let content2 = content;
	let nextFileName = files[i + 1];
	let prevFileName = files[i - 1];

	if(dublicates[f]) {
		throw new Error('pages-order.txt has duplicate entry: ' + f);
	}
	dublicates[f] = true;

	if(content2.indexOf('Связанные темы') < 0) {
		console.warn('no related link for: ' + f);
	}

	content2 = repcateLink(f, replacerNextPage, content2, 'Следующая страница ->', nextFileName);
	content2 = repcateLink(f, replacerPrevPage, content2, '<- Предыдущая страница', prevFileName);

	if(content2 !== content) {
		fs.writeFileSync(f, content2, 'utf8');
	}
	i++;
}


function repcateLink(f, replacer, content, linkText, filename) {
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