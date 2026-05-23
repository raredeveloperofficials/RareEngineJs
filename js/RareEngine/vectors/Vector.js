export class Vector2{

  constructor(x,y){

    if(x===undefined&&y===undefined){//()
      this.x = 0;
      this.y = 0;

    }else if(y===undefined){//(obj)

      if(typeof x === "number"){//(num)
        this.x = x;
        this.y = x;

      }else if(x instanceof Vector2){//(vec)
        this.x = x.x;
        this.y = x.y;
      }

    }else{

      if(typeof x==="number"&&typeof y==="number"){//(num,num)
        this.x = x;
        this.y = y;

      }else if(typeof x==="number"&&y instanceof Vector2){//(num,vec)
        this.x = x;
        this.y = y.y;

      }else if(x instanceof Vector2&&typeof y==="number"){//(vec,num)
        this.x = x.x;
        this.y = y;

      }else if(x instanceof Vector2&&y instanceof Vector2){//(vec,vec)
        this.x = x.x;
        this.y = y.y;
      }
    }
  }

  // =========================
  // BASIC
  // =========================

  copy(){
    return new Vector2(this.x,this.y);
  }

  clone(){
    return this.copy();
  }

  set(x,y){
    this.x = x;
    this.y = y;
    return this;
  }

  reset(){
    this.x = 0;
    this.y = 0;
    return this;
  }

  equals(v){
    return this.x===v.x&&this.y===v.y;
  }

  toString(){
    return `Vector2(${this.x}, ${this.y})`;
  }

  // =========================
  // MATH
  // =========================

  add(v){
    this.x += v.x;
    this.y += v.y;
    return this;
  }

  subtract(v){
    this.x -= v.x;
    this.y -= v.y;
    return this;
  }

  multiply(v){

    if(typeof v==="number"){
      this.x *= v;
      this.y *= v;
    }else{
      this.x *= v.x;
      this.y *= v.y;
    }

    return this;
  }

  divide(v){

    if(typeof v==="number"){
      this.x /= v;
      this.y /= v;
    }else{
      this.x /= v.x;
      this.y /= v.y;
    }

    return this;
  }

  // =========================
  // VECTOR INFO
  // =========================

  length(){
    return Math.sqrt(this.x*this.x + this.y*this.y);
  }

  lengthSquared(){
    return this.x*this.x + this.y*this.y;
  }

  distance(v){

    let dx = this.x - v.x;
    let dy = this.y - v.y;

    return Math.sqrt(dx*dx + dy*dy);
  }

  normalize(){

    let len = this.length();

    if(len!==0){
      this.x /= len;
      this.y /= len;
    }

    return this;
  }

  dot(v){
    return this.x*v.x + this.y*v.y;
  }

  angle(){
    return Math.atan2(this.y,this.x);
  }

  // =========================
  // INTERPOLATION
  // =========================

  lerp(v,t){

    this.x += (v.x - this.x) * t;
    this.y += (v.y - this.y) * t;

    return this;
  }

  // =========================
  // STATIC HELPERS
  // =========================

  static add(a,b){
    return new Vector2(a.x+b.x,a.y+b.y);
  }

  static subtract(a,b){
    return new Vector2(a.x-b.x,a.y-b.y);
  }

  static multiply(a,b){

    if(typeof b==="number"){
      return new Vector2(a.x*b,a.y*b);
    }

    return new Vector2(a.x*b.x,a.y*b.y);
  }

  static divide(a,b){

    if(typeof b==="number"){
      return new Vector2(a.x/b,a.y/b);
    }

    return new Vector2(a.x/b.x,a.y/b.y);
  }

  static distance(a,b){

    let dx = a.x - b.x;
    let dy = a.y - b.y;

    return Math.sqrt(dx*dx + dy*dy);
  }

  static lerp(a,b,t){

    return new Vector2(
      a.x + (b.x-a.x)*t,
      a.y + (b.y-a.y)*t
    );
  }

  // =========================
  // CONSTANTS
  // =========================

  static get zero(){
    return new Vector2(0,0);
  }

  static get one(){
    return new Vector2(1,1);
  }

  static get up(){
    return new Vector2(0,-1);
  }

  static get down(){
    return new Vector2(0,1);
  }

  static get left(){
    return new Vector2(-1,0);
  }

  static get right(){
    return new Vector2(1,0);
  }
}