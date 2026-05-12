import {Scene} from "./Imports.js";
export class Engine{
  
  static clearBody(){
    if(document!=null){
      while (document.body.firstChild) {
        document.body.removeChild(document.body.firstChild);
      }
    }
  }
  static createScene(){
    const s =new Scene();
    return s;
  }
  static createSceneToScreen(){
    const s = new Scene();
    s.initToBody();
    s.startScene();
    s.element().width = window.innerWidth;
    s.element().height = window.innerHeight;
    console.log(document.head)
    return s;
  }
}