[компоненты](Components-Overview) : ![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/scroll.png) MobileJoystick
===================================================================

Наследуется от [DSprite](components.DSprite), и включает в себя все его свойства.

**MobileJoystick** - компонент, для добавления игрового контроллера на сенсорный экран. Управление осуществляется сдвигом *MobileJoystick* объекта в нужном направлении.

Редактируемые свойства:
------------------------

#### isKeysController
Тип: [Boolean](Fields-Overview#Boolean)

Если это свойство установлено в *true*, то данный *MobileJoystick* управляет глобальными переменными игрового ввода [game.keys.left, game.keys.right, game.keys.up, game.keys.down](Game#keys).

------------------------

Свойства доступные из Javascript:
------------------------
#### isTouched
Тип: [Boolean](Fields-Overview#Boolean)

Возвращает *true* если игрок удерживает данный *MobileJoystick* нажатым.
______________________________________________
#### isActivated
Тип: [Boolean](Fields-Overview#Boolean)
Возвращает *true* если игрок сдвинул *MobileJoystick* в каком-либо направлении.
______________________________________________
#### joystickAngle
Тип: [Number](Fields-Overview#Number)
Угол в радианах, в направлении которого игрок сдвинул данный *MobileJoystick* в данный момент.
______________________________________________

[<- Предыдущая страница](components.Scene)
[Следующая страница ->](components.HTMLOverlay)

Связанные темы:
----------------------------
[Изменение формы кликабельной области при помощи компонента Shape](components.Shape#shape-as-hit-area)

[Callback редактор](editor.Properties#call)

[Свойства, унаследованные от Container](components.Container#name)

[Редактируемые поля](Fields-Overview)

