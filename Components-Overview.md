Компоненты
==========

Любой проект, созданный в Thing-Editor состоит из компонентов.

Компонент - это узел дерева сцены, имеющий редактируемые свойства. Комбинируя компоненты и задавая их свойства разработчик определяет что в конечном счете игрок увидит на экране. Так как Thing-Editor основан на [pixi.js](https://www.pixijs.com/), все Thing-Editor компоненты - это наследники PIXI класса [PIXI.DisplayObject](https://pixijs.download/dev/docs/PIXI.DisplayObject.html). Многие Thing-Editor компоненты расширяют некий pixi класс, а некоторые Thing-Editor компоненты являются непосредственно pixi классами, дополненными описанием редактируемых полей, для обеспечения совместимости с игровым редактором.

Thing-Editor имеет большой список встроенных компонентов (Рис. 1), которые могут быть полезны в любой игре.

![Окно компонентов](img/classes.jpg)

Рис. 1

При необходимости, в зависимости  от жанра разрабатываемой игры, разработчик может добавить свои собственные (custom) компоненты, унаследованные от встроенных компонентов.

[Подробнее о создании custom компонентов](Custom-Components)

<a id="components-list" class="anchor" href="#components-list" aria-hidden="true"></a>
Список стандартных компонентов Thing-Editor:
--------------------------------------------

 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/container.png) Container](components.Container)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/sprite.png) Sprite](components.Sprite)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/dsprite.png) DSprite](components.DSprite)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/movie.png) MovieClip](components.MovieClip)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/text.png) Text](components.Text)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/button.png) Button](components.Button)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/label.png) Label](components.Label)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/shape.png) Shape](components.Shape)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/fill.png) Fill](components.Fill)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spawner.png) Spawner](components.Spawner)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spawner-ring.png) SpawnerRing](components.SpawnerRing)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/music.png) BgMusic](components.BgMusic)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/slice9.png) NineSlicePlane](components.NineSlicePlane)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/select.png) SelectionHighlighter](components.SelectionHighlighter)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scroll.png) ScrollLayer](components.ScrollLayer)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/click-outside.png) ClickOutsideTrigger](components.ClickOutsideTrigger)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/ref.png) PrefabReference](components.PrefabReference)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/trigger.png) Trigger](components.Trigger)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/static-trigger.png) StaticTrigger](components.StaticTrigger)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scissor.png) Scissors](components.Scissors)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/mask.png) Mask](components.Mask)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/text-input.png) TextInput](components.TextInput)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/orientation-trigger.png) OrientationTrigger](components.OrientationTrigger)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/resizer.png) Resizer](components.Resizer)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/number-input.png) NumberInput](components.NumberInput)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/progress.png) ProgressBar](components.ProgressBar)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/tileGrid.png) Tilemap](components.Tilemap)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/fly-text.png) FlyText](components.FlyText)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scene.png) Scene](components.Scene)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scroll.png) MobileJoystick](components.MobileJoystick)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/html.png) HTMLOverlay](components.HTMLOverlay)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spine.png) Spine](components.Spine)

 Компоненты доступные из javascript
--------------------------------------------

 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/timer.png) Delay](components.Delay)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/promise.png) SceneLinkedPromise](components.SceneLinkedPromise)
 * [![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/promise.png) SceneLinkedRequest](components.SceneLinkedRequest)


[<- Предыдущая страница](editor.Notifications)
[Следующая страница ->](components.Container)

Связанные темы:
----------------------------
[Разработка Custom Компонентов](Custom-Components)

[Редактируемые поля](Fields-Overview)

[PIXI.js Container](https://pixijs.download/dev/docs/PIXI.Container.html)