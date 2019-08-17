[компоненты](/Megabyteceer/thing-editor/wiki/component) : SceneLinkedRequest
===================================================================


**SceneLinkedRequest** - компонент, аналог *javascript* функции [fetch](), который служит для отправки HTTP запросов. *SceneLinkedRequest* не доступен для добавления на сцену через редактор сцен, и используется только из *javascript* вызовом статического метода [SceneLinkedRequest.create().fetch()]().

> **Почему в игровой логике следует использовать *SceneLinkedRequest* вместо стандартного для javascript [fetch()]()?** HTTP запрос, созданный через *SceneLinkedRequest.create()* автоматически привязывается к текущей сцене, и если игрок закроет сцену и выйдет в главное меню игры, или на экране появится модальный диалог, запрос будет приостановлен до возвращения игрока в сцену, в которой запрос был создан. В дополнение, в игровом редакторе, игра может быть поставлена на паузу в целях отладки. Если сцена или объект, к которому запрос привязан уничтожается - то запрос будет отменен автоматически. Это позволяет избежать большого количетсва ошибок при разработке.

Методы:
------------------------

##### SceneLinkedRequest.create (owner : DisplayObject = game.currentContainer)
**Возвращамый тип:** [SceneLinkedRequest]

Создает привязанный к сцене HTTP запрос.

Параметром **owner** можно задать экранный объект, к которому будет привязан созданный запрос в качестве дочернего объекта. Если оставить этот параметр пустым, то созданный запрос будет привязан к [game.currentContainer]().
_____________________________________________
#### text()
**Возвращаемый тип:** SceneLinkedRequest
Устанавливает формат данных, возвращаемых запросом, в текстовый *String*.
_____________________________________________
#### json()
**Возвращаемый тип:** SceneLinkedRequest
Устанавливает формат данных, возвращаемых запросом, в JSON. Данный формат включен по умолчанию.
_____________________________________________
#### blob()
**Возвращаемый тип:** SceneLinkedRequest
Устанавливает формат данных, возвращаемых запросом, в *Blob*.
_____________________________________________
#### arrayBuffer()
**Возвращаемый тип:** SceneLinkedRequest
Устанавливает формат данных, возвращаемых запросом, в *ArrayBuffer*.
_____________________________________________
#### fetch(url : String, options : [Object], fetchOverride : Function = null)
**Возвращаемый тип:** Promise

Отправка HTTP запроса. Параметры **url** и **options**, полностью совпадают с параметрами стандартного *javascript* метода [fetch](), потому как именно он используется компонентом *SceneLinkedRequest* внутри. Параметр *fetchOverride* позволяет подменить стандартный *fetch* и использовать для запроса свою функцию.
Возвращаемый Promise в качесве результата передает данные, в формате *json*, *text*, *blob* или *arrayBuffer*, в зависимости от того в какой режим данных запрос был переключен перед вызовом *fetch* метода. См. методы установки формата возвращаемых данных: [text](), [json](), [blob](), [arrayBuffer]().

```javascript
	import SceneLinkedRequest from "/thing-engine/js/components/scene-linked-request.js";


	let r = SceneLinkedRequest.create(owner); //returns display object sceneLinkedRequest, linked to owner or game.currentContainer

	r.text() //convert result in text string
	.fetch('https://google.com') //methos fetch has same interface as https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
	.then((txt) => {
		console.log(txt);  //use response as you want.
	});
```

Фактически, отправка запроса и получение ответа происходят внутри метода [update](), компонента *SceneLinkedRequest*. Это автоматически приостанавливает и отменяет запрос в случае, если сцена, к которой запрос привязан, в данный момент не активна.

[<- Предыдущая страница](components.Spine)
[Следующая страница ->](components.Scissors)

Связанные темы:
----------------------------
[редактор тайловых карт](),
[Tilemap.tileMapProcessor]()
[Компоненты](Components-Overview),
[Редактируемые поля](Fields-Overview)