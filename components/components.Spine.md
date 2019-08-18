[компоненты](/Megabyteceer/thing-editor/wiki/component) : ![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/spine.png) Spine
===================================================================

Наследуется от [Container](components.Container), и включает в себя все его свойства.

**Spine** - компонент, позволяющий разместить на сцене анимацию созданную в [Spine](https://esotericsoftware.com)

Для добавления Spine анимаций в проект, необходимо скопировать .json файл и его ресурсы в подпапку папки **/img/** проекта.

Пример использования Spine анимации можно найти в тестовом проекте [thing-project-example](https://github.com/Megabyteceer/thing-project-example), который устанавливается вместе с Thing-Editor в [инструкции по установке](/Megabyteceer/thing-editor#installation).

Редактируемые свойства:
------------------------

#### spineData
Тип: [String](Fields-Overview#String)

В редакторе свойств, данное поле представляет из себя выпадающий список, с перечислением всех доступных в проекте Spine ресурсов. В javascript значению этого поля представляет из себя строку, в том виде как она выглядит в выпадающем списке (путь .json файлу Spine ресурса).
_____________________________________________
#### currentAnimation
Тип: [String](Fields-Overview#String)

Каждый Spine ресурс может содержать в себе несколько анимаций. В редакторе свойств, данное поле представляет из себя выпадающий список, с перечислением всех доступных анимаций в Spine ресурсе заданном в поле [spineData](#spineData). В javascript значению этого поля представляет из себя строку с именем анимации.
_____________________________________________
#### isPlaying
Тип: [Boolean](Fields-Overview#Boolean)

Запускает/останавливает воспроизведение Spine анимации.
_____________________________________________
#### loop
Тип: [Boolean](Fields-Overview#Boolean)

Включает/выключает зацикленность Spine анимации.
_____________________________________________
#### speed
Тип: [Number](Fields-Overview#Number)

Скорость воспроизведения Spine анимации.

------------------------

Методы:
------------------------

##### setCurrentAnimation (animationName : String)

Устанавливает значение для [currentAnimation](#currentAnimation) поля.
______________________________________________
##### play ()

Запускает воспроизведение анимации.
______________________________________________
##### stop ()

Останавливает воспроизведение анимации.
______________________________________________


[<- Предыдущая страница](components.HTMLOverlay)
[Следующая страница ->](components.SceneLinkedRequest)

Связанные темы:
----------------------------

[Свойства, унаследованные от Container](components.Container#name)

[Компоненты](Components-Overview)

[Редактируемые поля](Fields-Overview)

[Spine animation](https://esotericsoftware.com)