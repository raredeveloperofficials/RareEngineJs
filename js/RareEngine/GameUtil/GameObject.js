import {Vector2,Component} from "../Imports.js";
export class GameObject{
  #components = null;
  myScene = null;
  #parent = null;
  #children = null;
  constructor(name){
    if(name === undefined){
      this.name = name;
    }else{
      this.name = "gameobject";
    }
    this.position = new Vector2();
    this.globalposition = new Vector2();
    this.scale = new Vector2(100);
    this.rotation = 0;
    this.tags = [];
    this.#children=[];
    this.#components = [];
  }
  children(){
    return this.#children;
  }
  addChild(child){
    if(child  instanceof GameObject){
      child.myScene = this.myScene;
      this.#children.push(child);
    }
  }
  removeChild(child){
    this.#children.remove(child);
  }
  computeGlobalPosition(){
    if(this.#parent === null){
      this.globalposition = this.position;
    }else{
      const gpp = this.#parent.computeGlobalPosition();
      this.globalposition = new Vector2(gpp.x+this.position.x,gpp.y+this.position.y);
    }
    return this.globalposition;
  }
  setParent(parent){
    if(parent instanceof GameObject){
      this.#parent = parent;
    }
  }
  getParent(){
    return this.#parent;
  }
  addComponent(component){
    if(component instanceof Component){
      component.myObject = this;
      this.#components.push(component);
    }
  }
  getComponentsSize(){
    return this.#components.length;
  }
  getComponentAt(index){
    return this.#components[index];
  }
  components(){
    return this.#components;
  }
  removeComponent(component){
    if(component instanceof Component){
      this.#components.remove(Component);
    }
  }
}