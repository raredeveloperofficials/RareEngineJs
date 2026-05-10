export class Vector2{
  constructor(x,y){
    if(x===undefined&&y === undefined){//()
      this.x = 0;
      this.y = 0;
    }else if(y===undefined){//(obj)
      if(typeof x === "number"){//(num)
        this.x = x;
        this.y = x;
      }else if(x  instanceof Vector2){//(vec)
        this.x = x.x;
        this.y = x.y
      }
    }else{
      if(typeof x === "number"&&typeof y === "number"){//(num,num)
        this.x = x;
        this.y = y;
      } else if(typeof x === "number"&&y instanceof Vector2){//(num,vec)
        this.x = x;
        this.y = y.y;
      } else if(x instanceof Vector2&&typeof y === "number"){//(vec,num)
        this.x = x.x;
        this.y = y;
      } else if(x instanceof Vector2&&y instanceof Vector2){//(vec,vev)
        this.x = x.x;
        this.y = y.y;
      } 
    }
  }
  
  copy(){
    return new Vector2(this.x,this.y);
  }
  set(x,y){
    this.x = x;
    this.y = y;
  }
}