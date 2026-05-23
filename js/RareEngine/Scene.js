import {Engine,GameObject,Component,Renderer,Vector2} from "./Imports.js";
export class Scene{
  bgColor = "black";
  touches = []
  #element = null;
  sceneActive = false
  #objects = null;
  #frames = 0;
  #delta = 0;
  zoom = 1;
  #previous = 0;
  constructor(){
      this.#element = document.createElement("canvas");
      this.#objects = [];
      this.cameraposition = new Vector2();
      document.addEventListener("touchstart",e=>this.#input(e));
      document.addEventListener("touchmove",e=>this.#input(e));
      document.addEventListener("touchend",e=>this.#input(e));
  }
  #input(event){
    this.touches.length = 0;
    for(let i = 0; i < event.changedTouches.length; i++){
      let t = event.changedTouches[i];
      let x = (t.clientX - this.#element.width / 2) / this.zoom + this.cameraposition.x;
      let y = -((t.clientY - this.#element.height / 2) / this.zoom) + this.cameraposition.y;
      let p = new Vector2(x,y);
      let touch ={
            type: event.type,
            id: t.identifier,
            x: x,
            y: y
        };
      for(const object of this.#objects){
        if(object instanceof GameObject&&object.pointInside(p)){
          for(const comp of object.components()){
            if(comp instanceof Component){
              comp.input(touch,event);
            }
          }
        }
      }
      this.touches.push(touch);
    }
  }
  initToBody(){
    Engine.clearBody();
    document.body.append(this.#element);
  }
  element(){
    return this.#element;
  }
  
  update(){
    this.frames += 1;
    this.#delta = (performance.now()-this.#previous)/1000;
    this.#previous= performance.now();
    
    const ctx = this.#element.getContext("2d");
    ctx.fillStyle = this.bgColor;
    ctx.fillRect(0, 0, this.#element.width, this.#element.height);
    ctx.save();
    ctx.translate(
      this.#element.width / 2,
      this.#element.height / 2
    );
  
    ctx.translate(-this.cameraposition.x,this.cameraposition.y);
    ctx.scale(this.zoom, -this.zoom);
    
    
    this.#updateObjs(ctx,this.#objects);
    
    ctx.restore();
    
    if(this.sceneActive){
      requestAnimationFrame(()=>this.update());
    }
  }
  #updateObjs(ctx,objects){
    for(const object of objects){
      this.#updateObj(ctx,object);
    }
  }
  #updateObj(ctx,object){
    if(object instanceof GameObject){
        object.computeGlobalPosition();
        ctx.save();
        ctx.translate(object.globalposition.x,object.globalposition.y);
        for(const comp of object.components()){
          if(comp instanceof Component){
            if(!comp.started){
              comp.start();
              comp.started = true;
            }
            comp.update(this.frames,this.#delta);
          }
          if(comp instanceof Renderer){
            ctx.scale(1,-1);
            comp.render(ctx);
            ctx.scale(1,-1);
          }
        }
        this.#updateObjs(ctx,object.children());
        ctx .restore();
      }
    
  }
  startScene(){
    this.#startObjects(this.#objects);
    this.sceneActive = true;
    this.update();
  }
  #startObjects(objects){
    for(const object of objects){
      for(const comp of object.components()){
        comp.start();
      }
      this.#startObjects(object.children());
    }
    
  }
  addObject(object){
    if(object instanceof GameObject){
      object.myScene = this;
      this.#objects.push(object);
    }
  }
  getObjectsSize(){
    return this.#objects.length;
  }
  getObjectAt(index){
    return this.#objects[index];
  }
  removeObject(object){
    if(object instanceof GameObject){
      this.#objects.remove(object);
    }
  }
}