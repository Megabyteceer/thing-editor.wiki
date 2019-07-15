Компоненты
==========

Любой проект, созданный в Thing-Editor состоит и компонентов.

Компонент - это узел дерева сцены, имеющий редактируемые свойства. Комбинируя компонеты и задавая их свойства разработчик определяет что в конечном счете игрок увидит на экране. Так как Thing-Editor основан на [pixi.js](https://www.pixijs.com/), все Thing-Editor компоненты - это наследнники PIXI компонентов (DisplayObjects). Многие Thing-Editor компоненты расширяют некий pixi компонет, а некоторые Thing-Editor компоненты являются непосредственно pixi классами, дополненными описанием редактируемых полей, для обеспечения совместимости с игровым редактором.

Thing-Editor имеет большой спосок встроенных компонентов (Рис. 1), которые могут быть полезны в любой игре.

![Окно компонентов](img/classes.jpg)
Рис. 1

При необходимости, в зависимости  от жанра разрабатываемой игры, разработчик может добавить свои собственные (custom) компоненты, унаследованные от встроенных компонентов. Custom компонент - это javascript файл расположенный в папке ['game-objects'](https://github.com/Megabyteceer/thing-project-example/tree/master/src/game-objects). Примеры простых компонентов можно найти в тестовом проекте [thing-project-example](https://github.com/Megabyteceer/thing-project-example), который устанавливается вместе с Thing-Editor в [инструкции по установке](/Megabyteceer/thing-editor#installation).

[Подробнее о создании custom компонентов]()


Список стандартных компонентов:
[Container](components.Container)
[Sprite](components.Sprite)
[DSprite](components.DSprite)
[MovieClip](components.MovieClip)
[Scene](components.Scene)
[Button](components.Button)
[OrientationTrigger](components.OrientationTrigger)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
[DSprite](components.DSprite)
