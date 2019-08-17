[компоненты](/Megabyteceer/thing-editor/wiki/component) : ![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/click-outside.png) ClickOutsideTrigger
===================================================================

Наследуется от [Container](components.Container), и включает в себя все его свойства.

**ClickOutsideTrigger** - компонет, который позволяет отследить нажатие за пределами контейнера. Этот компонет полезен для автоматического сворачивания выдвигающихся панелей интерфейса, скрытия подсказок. Дочтаточно обернуть объект, клик за пределами которого нужно отследить в этот компонет.

Редактируемые свойства:
------------------------

#### onClickOutside
Тип: [call](Fields-Overview#call)

Текстовое поле определяющее путь к методу, который будет вызван при клике за пределами данного контейнера. Подробнее см. [Callback редактор]()
Чаще всего указывает на метод [hide](components.Trigger#hide) объекта [Trigger](components.Trigger)

[<- Предыдущая страница](components.ScrollLayer)
[Следующая страница ->](components.PrefabReference)

Связанные темы:
----------------------------
[Свойства, унаследованные от Container](components.Container#name)

[Компоненты](Components-Overview)

[настройки проекта]()