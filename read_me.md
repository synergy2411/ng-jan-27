### NodeJS project initialize

> npm init -y [Generate package.json file]
> npm install typescript @types/node -D
> npx tsc --init [Compilation Context - tsconfig.json]

### JavaScript DataTypes :

- Primitive : Number, String, Boolean, Symbol
- Reference : Date, Array, Object, Function

### ES6 - ECMA Script 6 / 2015 - ES2015

- Classes
- Arrow Function
- Destructruing
- Spread / Rest
- Template Literals

### Utility Types

- Object Transformation (pick, partial, omit, required, record etc)
- Union & Nullability Type (exclude, extract, nonNullable)
- Function & Async Helpers (returnType, parameters, awaited)

### Discriminated Union

- Multiple objects share common literal property
- Skips multiple null checks

### Decorators: used for meta-programming; change the default behaviour of objects

- Class : @Component, @Directive, @Injectable, @Pipe
- Method : @HostListener
- Property : @Input, @Output, @hostBinding
- Parameter : @Optional, @Skip, @Host etc

### Generics : placeholder for data types

- 'extends' impose the constraint on datatype

### Promise : plcaeholder for future value

- Pending : yet to complete
- Settled : completed; either resolve or reject

- then()
- async...await

# Angular & Other JS libraries / framework

- Angular : 2014; Framework; Component based, form validation, create single page apps, ajax calls, animation, DOM manipulation, MV\* PAttern, SSR etc
- AngularJS (v1.x) : Library (2011)
- React : Small library (35-40kb); renders the UI quickly; State, Props, VDOM, Reconciliation process, diffing algo etc, Component based
- Vue : Progressive framework; best of both Angular and React
- jQuery : DOM Manipulation, Animation, AJAX calls
- NextJS (SSR): Server side React; runs very fast in browser
- Knockout : MVVM Pattern with two way data binding
- Backbone : MVC pattern at client side
- Stencil : Component based; VDOM
- Electron : Desktop apps using JS
- Polymer : Create Rich Web components
- Ember : frequent changes

## Angular CLI (ng) Tool

- Project structure
- Angular building blocks
- Configuration

- npm install @angular/cli@22 -g
- ng version
- ng new ng-workspace --create-application=false [Generate angular workspace; multple angular apps / libraries]
- ng new ng-app [generate single angular app]
- cd ng-app
- npm start

### Angular CLI (ng) Tool

- ng generate component path/to/component

### Semantic Versioning

X.Y.Z
Major.Minor.Patch

^
~

### Angular Bootstrap Process

npx : executable

### Bootstrap installation

> npm install bootstrap@5

### Signals

- signal(): .set() and .update()
- linkedSignal():
  > based on source signals and resets whenever the source signal changes
  > linkedSignals will have thier own state which can be independently set() and update()
- computed() : drived from source and read-only
- effect() : runs the side effect whenever the signal inside it will change
- model()

## Nested Component Communication

- Parent to child -> @Input() / input()
- Child to parent -> @Output() + EventEmitter / output()
