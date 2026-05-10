import {Renderer} from "../../../Imports.js";
export class ImageRenderer extends Renderer{
  #image = null;
  imgloaded = false;
  constructor(){
    super();
    this.#image = new Image();
    
  }
  setImageSrc(src){
    if(typeof src === "string"){
      this.imgloaded = false;
      this.#image = new Image();
        this.#image.onload = ()=>{
        this.imgloaded = true;
      }
      this.#image.onerror = (err) => {
       console.error("Error loading image:", src, err);
       };
      this.#image.src = src;
    }
  }
  render(ctx){
    if(this.#image){
      if(this.imgloaded){
        ctx.drawImage(this.#image,(-this.myObject.scale.x/2)+this.offset.x,(-this.myObject.scale.y/2)+this.offset.y,this.myObject.scale.x,this.myObject.scale.y);
      }
    }
  }
}