[компоненты](ParticleContainer) : ![Иконка компонента](https://raw.githubusercontent.com/Megabyteceer/thing-editor/master/img/tree/particle-container.png) ParticleContainer
===================================================================

**ParticleContainer** - этот компонент является полной копией обычного [контейнера](components.Container), за исключением того, что [forAllChildren]() и [gotoLabelRecursive]() данного компонента переопределены пустыми методами в целях оптимизации. В дополнение к этому, дочерние элементы данного контейнера сортируются по убыванию значения поля [alpha]().
Основное назначение *ParticleContainer* - целевой контейнер для компонента [Spawner](components.Spawner).

[<- Предыдущая страница](components.BitmapText)
[Следующая страница ->](ProjectSettings)

Связанные темы:
----------------------------
[Компоненты](Components-Overview)

[Редактируемые поля](Fields-Overview)
