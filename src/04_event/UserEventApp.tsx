<<<<<<< HEAD
import BookEvent from "./BookEvent"
import BookState from "./BookState"

// import BookEvent from "./BookEvent";
export function UserEventApp() {
  const bookEventHandling = () => {
    // 책 구매 - 키가 묶여서 서버에 전송
    alert("외부에서 함수를 정의해서 한번에 이벤트를 처리")
  }

  return (
    <>
      <BookState />
      <br />
      <BookEvent bookType={{ name: "java", price: 100 }}
        orderHandling={() => {
          { alert("이자리에서 필요한 동작을 구현") }
        }} />
      <br />
      <BookEvent bookType={{ name: "javascript", price: 200 }}
        orderHandling={bookEventHandling} />
    </>
  )
=======
import BookEvent from "./BookEvent"
import BookState from "./BookState"

// import BookEvent from "./BookEvent";
export function UserEventApp() {
  const bookEventHandling = () => {
    // 책 구매 - 키가 묶여서 서버에 전송
    alert("외부에서 함수를 정의해서 한번에 이벤트를 처리")
  }

  return (
    <>
      <BookState />
      <br />
      <BookEvent bookType={{ name: "java", price: 100 }}
        orderHandling={() => {
          { alert("이자리에서 필요한 동작을 구현") }
        }} />
      <br />
      <BookEvent bookType={{ name: "javascript", price: 200 }}
        orderHandling={bookEventHandling} />
    </>
  )
>>>>>>> af42582ca47e3cc0959f8e973bb4d20c04d32ef8
}