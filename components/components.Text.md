[компоненты](Components-Overview) : ![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/text.png) Text
===================================================================

Наследуется от [Sprite](components.Sprite), и включает в себя все его свойства, кроме *image*.

**Text** - статический, видимый на игровом экране текст, использующий шрифт браузера. Text - это класс, напрямую взятый из [pixi.js](https://pixijs.download/dev/docs/PIXI.Text.html)

*Text* поддерживает мультиязычность (локализацию). [Подробнее](editor.Text)

Thing-Editor расширяет стандартный *pixi Text* несколькими свойствами, для его совместимости с редактором свойств. В дополнение, для текста с выравниванием по середине, Thing-Editor округляет pivot, с той целью, чтобы текстовые поля имеющие не четные размеры, не размывались из-за особенностей WebGL.

Редактируемые свойства:
------------------------

#### text
Тип: [String](Fields-Overview#String)

Строковое значение, отвечающее за то, какой именно текст будет отображаться на игровом экране. Поле напрямую унаследовано из [pixi](https://pixijs.download/dev/docs/PIXI.Text.html#text)
_____________________________________________
#### translatableText
Тип: [String](Fields-Overview#String)

Thing-Editor поддерживает мультиязычные проекты [Подробнее](editor.Text). Данное поле отвечает за то, какая именно текстовая строка из текстовых ресурсов, будет отображаться на игровом экране. В редакторе свойств это поле имеет вид выпадающего списка со всеми имеющимися в проекте текстовыми ресурсами. Подробнее: [Редактор текстовых ресурсов](editor.Text)

------------------------

Поля стиля:
------------------------

#### style.fontSize
Тип: [Number](Fields-Overview#Number)

Размер шрифта. Поле является оберткой для [pixi TextStyle.fontSize](https://pixijs.download/dev/docs/PIXI.TextStyle.html)
_____________________________________________

#### style.align
Тип: [String](Fields-Overview#String)

Выравнивание текстового поля по ширине. В редакторе свойств это поле представляет из себя выпадающий список с доступными вариантами выравнивания. В добавок к тому, что является оберткой для [pixi TextStyle.align](https://pixijs.download/dev/docs/PIXI.TextStyle.html), в Thing-Editor это поле управляет опорной точкой текстового объекта, благодаря чему текст выравнивается относительно опорной точки.
_____________________________________________

#### verticalAlign
Тип: [String](Fields-Overview#String)

Выравнивание текстового поля по высоте. В редакторе свойств это поле представляет из себя выпадающий список с доступными вариантами выравнивания.
_____________________________________________
#### style.fill
Тип: [String](Fields-Overview#String)

Цвет заливки текста. Поле является оберткой для [pixi TextStyle.fill](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Поддерживаются значения, корректные для CSS цвета. #FFFFFF, red, rgb(122,122,140). Для использования градиентной заливки, добавьте несколько цветовых значений через запятую.
_____________________________________________
#### style.fillGradientStops
Тип: [String](Fields-Overview#String)

Данное поле управляет градиентом заливки [style.fill](#style.fill) и активируется в том случае, если в заливке указано более одного цветового компонента через запятую. Подробнее и градиентах в *PIXI* [pixi gradients](https://pixijs.download/dev/docs/PIXI.TextStyle.html#fillGradientStops). Числовые значения в данном поле указываются через запятую.

_____________________________________________
#### style.strokeThickness
Тип: [Number](Fields-Overview#Number)

Толщина обводки текста. Поле является оберткой для [pixi TextStyle.strokeThickness](https://pixijs.download/dev/docs/PIXI.TextStyle.html).
_____________________________________________
#### style.stroke
Тип: [String](Fields-Overview#String)

Цвет обводки. Поле является оберткой для [pixi TextStyle.stroke](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Поддерживаются значения, корректные для CSS цвета. #FFFFFF, red, rgb(122,122,140). Поле активно только в том случае, если значение поля [strokeThickness](#strokeThickness) больше нуля.
_____________________________________________
#### style.fontFamily
Тип: [String](Fields-Overview#String)

Шрифт текстового поля. Поле является оберткой для [pixi TextStyle.fontFamily](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Поддерживаются значения, корректные для свойства [CSS font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family). Если это поле пустое, то будет использоваться [шрифт проекта по умолчанию](ProjectSettings#defaultfont--string).

_____________________________________________
#### style.fontWeight
Тип: [String](Fields-Overview#String)

Шрифт текстового поля. Поле является оберткой для [pixi TextStyle.fontWeight](https://pixijs.download/dev/docs/PIXI.TextStyle.html). В редакторе свойств это поле представляет из себя выпадающий список с доступными вариантами начертания шрифта. Шрифт, используемый для отрисовки поля должен поддерживать выбранное начертание, иначе изменение данного поля не будет иметь эффекта.
_____________________________________________
#### style.leading
Тип: [Number](Fields-Overview#Number)

Межстрочное расстояние. Поле является оберткой для [pixi TextStyle.leading](https://pixijs.download/dev/docs/PIXI.TextStyle.html).
_____________________________________________
#### style.padding
Тип: [Number](Fields-Overview#Number)

Обрезка текстуры текста. Поле является оберткой для [pixi TextStyle.padding](https://pixijs.download/dev/docs/PIXI.TextStyle.html). Обычно, значение это поля должно оставаться равным нулю, однако часто, некоторые шрифты и текст могут вызывать эффект обрезки букв. Увеличение значения этого поля позволяет расширить текстуру отводимую под отрисовку текста, что избавляет от эффекта обрезки.
_____________________________________________
#### style.letterSpacing
Тип: [Number](Fields-Overview#Number)

Расстояние между символами. Поле является оберткой для [pixi TextStyle.letterSpacing](https://pixijs.download/dev/docs/PIXI.TextStyle.html).
_____________________________________________
#### textTransform
Тип: [Number](Fields-Overview#Number)

Позволяет применить верхний или нижний регистр к тексту (uppercase, lowercase), либо сделать первые буквы всех слов заглавными (capitalize).
_____________________________________________
#### style.lineHeight
Тип: [Number](Fields-Overview#Number)

Расстояние между строками. Поле является оберткой для [pixi TextStyle.lineHeight](https://pixijs.download/dev/docs/PIXI.TextStyle.html).
_____________________________________________
#### maxWidth
Тип: [Number](Fields-Overview#Number)

Максимальная ширина текста в пикселях. При установке значения этого поля больше 0, для текстового объекта включается механизм ограничения ширины. Это имеет смысл для мультиязычных полей, когда ширина текста может меняться в зависимости от  активного языка, либо для текстовых полей с динамически генерируемым текстом, когда размер текста заранее не известен, а экранная область отводимая под текст ограничена.
 
Ширина текстового поля ограничивается путем установки его *scale.x* и *scale.y*, что делает невозможным ручное редактирование *scale.x* и *scale.y* текстового поля.

> После установки *maxWidth* равным нулю, чтобы отключить ограничение ширины, *scale.x* и *scale.y* могут остаться не равными единице, в этом случае может понадобиться их ручная корректировка. 
------------------------

Методы:
------------------------

#### setAlign (*labelName* : [String](Fields-Overview#String))
Данный метод позволяет установить способ выравнивания текстового поля. Данный метод введен для возможность управлять выравниванием поля в зависимости от ориентации игрового экрана, через [OrientationTrigger](components.OrientationTrigger) вызовом метода *setAlign* через поля [onPortrait](components.OrientationTrigger#onportrait), [onLandscape](components.OrientationTrigger#onlandscape).
_____________________________________________
#### setTextByPath (*path* : [String](Fields-Overview#String))
Данный метод позволяет установить значение поля [text](#text), через [data-path](Fields-Overview#data-path) путь к переменной, значение которой будет взято в качестве целевого.
_____________________________________________

------------------------

Служебные поля:
------------------------

#### Edit Text

В редакторе свойств - это поле представляет из себя кнопку, для быстрого перехода в [редактор тестовых ресурсов](editor.Text). При ее нажатии произойдет переход к редактированию текстового ресурса, привязанного к даному *Text* объекту (когда значение поля [translatableText](#translatableText) установлено), либо произойдет открытие диалога создания нового текстового ресурса, если значение поля [translatableText](#translatableText) не установлено. В javascript это поле не доступно.


[<- Предыдущая страница](components.MovieClip)
[Следующая страница ->](components.MultilineText)

Связанные темы:
----------------------------
[редактор тестовых ресурсов](editor.Text)

[функции локализации](utils.L)

[Свойства, унаследованные от Sprite](components.Sprite#image)

[Компоненты](Components-Overview)

[Редактируемые поля](Fields-Overview)

[PIXI.Text](https://pixijs.download/dev/docs/PIXI.Text.html)