import {Engine,GameObject,ImageRenderer,Component} from "./RareEngine/Imports.js";
document.addEventListener("DOMContentLoaded",()=>{
  const s = Engine.createSceneToScreen();
  const obj = new GameObject();
  obj.scale.set(400,400);
  obj.position.set(0,0);
  const img = new ImageRenderer();
  const pl = new Player();
  img.setImageSrc("logo.png");
  obj.addComponent(img);
  obj.addComponent(pl);
  s.addObject(obj);
});
class Player extends Component{
  update(frames,delta){
    this.myObject.myScene.cameraposition.x += delta*100;
    this.myObject.myScene.cameraposition.y += delta*100;
  }
}