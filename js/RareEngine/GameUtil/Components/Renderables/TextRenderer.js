import {Renderer} from "../../../Imports.js";

export class TextRenderer extends Renderer{
  
  text = "Text";
  fontSize = 30;
  fontFamily = "Arial";
  color = "white";
  
  align = "center";
  baseline = "middle";
  
  strokeColor = null;
  strokeSize = 0;

  render(ctx){

    ctx.font = `${this.fontSize}px ${this.fontFamily}`;
    ctx.fillStyle = this.color;

    ctx.textAlign = this.align;
    ctx.textBaseline = this.baseline;

    // Fill Text
    ctx.fillText(
      this.text,
      this.offset.x,
      this.offset.y
    );

    // Stroke Text
    if(this.strokeColor != null && this.strokeSize > 0){
      ctx.strokeStyle = this.strokeColor;
      ctx.lineWidth = this.strokeSize;

      ctx.strokeText(
        this.text,
        this.offset.x,
        this.offset.y
      );
    }

  }
}