<<<<<<< HEAD
import "./user.css";
const adminName = "admin"; //서버에서 데이터를 초기화. 들고온다는뜻ㅋ;

function UserCssApp(){
  return(
    <>
      <div>{adminName === "admin"? (<h1>관리자님</h1>):(<h1>로그인하세용</h1>)}</div>
      <UserMessage/>
      <UserMessage/>
      <UserMessage/>
      <UserMessage/>
    </>
  );
}

function UserMessage(){
  const userBackColor={backgroundColor: "red"}; //css를 react화 한거다~~
  return(
    <>
     <h3 style= {userBackColor} className="userStyle">UserMessage</h3>
    </>
  );
}

=======
import "./user.css";
const adminName = "admin"; //서버에서 데이터를 초기화. 들고온다는뜻ㅋ;

function UserCssApp(){
  return(
    <>
      <div>{adminName === "admin"? (<h1>관리자님</h1>):(<h1>로그인하세용</h1>)}</div>
      <UserMessage/>
      <UserMessage/>
      <UserMessage/>
      <UserMessage/>
    </>
  );
}

function UserMessage(){
  const userBackColor={backgroundColor: "red"}; //css를 react화 한거다~~
  return(
    <>
     <h3 style= {userBackColor} className="userStyle">UserMessage</h3>
    </>
  );
}

>>>>>>> af42582ca47e3cc0959f8e973bb4d20c04d32ef8
export default UserCssApp;