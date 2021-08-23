[компоненты](Components-Overview) : ![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/click-outside.png) ClickOutsideTrigger
===================================================================

Наследуется от [Container](components.Container), и включает в себя все его свойства.

**ClickOutsideTrigger** - компонент, который позволяет отследить нажатие за пределами контейнера. Этот компонент полезен для автоматического сворачивания выдвигающихся панелей интерфейса, скрытия подсказок. Достаточно обернуть объект, клик за пределами которого нужно отследить в этот компонент.

Редактируемые свойства:
------------------------

#### onClickOutside
Тип: [call](Fields-Overview#call)

Текстовое поле определяющее путь к методу, который будет вызван при клике за пределами данного контейнера. Подробнее см. [Callback редактор](editor.Properties#call)
Чаще всего указывает на метод [hide](components.Trigger#hide) объекта [Trigger](components.Trigger)
_____________________________________________
#### additionalContainers
Тип: [Number](Fields-Overview#Number)

Список дополнительных контейнеров, не являющихся дочерними контейнерами экземпляра **ClickOutsideTrigger**, клик по которым будет считаться внутренним, и не вызывать срабатывания [onClickOutside](#onClickOutside) события. Значения данного поля представляет из себя одну, или множество записей, в формате [data-path редактора](Fields-Overview#data-path), разделенных запятой.

[<- Предыдущая страница](components.ScrollLayer)
[Следующая страница ->](components.PrefabReference)

Связанные темы:
----------------------------
[Свойства, унаследованные от Container](components.Container#name)

[Callback редактор](editor.Properties#call)

[Компоненты](Components-Overview)