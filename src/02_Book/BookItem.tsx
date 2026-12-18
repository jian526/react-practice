<<<<<<< HEAD
interface BookType{
name : string;
price : number;
text:( string | number ) 
//?가 붙으니까 있을수도 있고 없을수도있고 텍스트가 들어올수도 있고넘버가 들어올수도 잇꼬...
}
// export function BookItem(props :{ name : string; price : number; }){
export function BookItem(props: BookType){
  return(
    <div>
      <h1>
      이름 : {props.name} , 가격: {props.price} , 기타사항: {props.text}
      </h1>
    </div>
  );
}
=======
interface BookType{
name : string;
price : number;
text:( string | number ) 
//?가 붙으니까 있을수도 있고 없을수도있고 텍스트가 들어올수도 있고넘버가 들어올수도 잇꼬...
}
// export function BookItem(props :{ name : string; price : number; }){
export function BookItem(props: BookType){
  return(
    <div>
      <h1>
      이름 : {props.name} , 가격: {props.price} , 기타사항: {props.text}
      </h1>
    </div>
  );
}
>>>>>>> af42582ca47e3cc0959f8e973bb4d20c04d32ef8
