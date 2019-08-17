[компоненты](/Megabyteceer/thing-editor/wiki/component) : ![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/select.png) SelectionHighlighter
===================================================================

Наследуется от [MovieClip](components.MovieClip), и включает в себя все его свойства.

**SelectionHighlighter** - компонент, предназначенный для обазначения выбора некоторого объекта на экране.

*SelectionHighlighter* требует присутствия четырех дочерних уловых элементов с именами **lt, rt, lb, rb**, которые соответствуют четырем углам. Эти элементы будут спозици

Свойства доступные из Javascrip:
------------------------
#### selectedObject
Тип: [DisplayObject]

Текущий выделенный объект.

------------------------

Методы:
------------------------

#### select (object : DisplayObject | String | null)

Устанавливает выделение на экранный объект *object* переданный в качестве параметра.
Если метод вызван с пустым параметром, то выделение будет снято, и *SelectionHighlighter* станет невидимым.
Если в качестве параметра будет передана строка, она будет использована как 'data-path' путь к целевому объекту.
При выделение объекта для *SelectionHighlighter* объекта вызывается метод [gotoLabelRecursive](components.MovieClip#gotolabelrecursive-labelname--string) с меткой **'select'**.

[<- Предыдущая страница](components.NineSlicePlane)
[Следующая страница ->](components.ScrollLayer)

Связанные темы:
----------------------------
[Изменение формы кликабельной области при помощи компонента Shape](components.Shape#shape-as-hit-area),
[Callback редактор](),
[Свойства, унаследованные от Container](components.Container#name),
[Редактируемые поля](Fields-Overview)

