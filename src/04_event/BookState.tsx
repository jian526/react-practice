<<<<<<< HEAD
import { useState } from "react";

function BookState() {
  const [isButtonFlag, buttonSate] = useState<boolean>(false);
  const buttonHandling = () => {
    buttonSate(!isButtonFlag)
  }
  return (
    <>
      <button onClick={buttonHandling}>
        {isButtonFlag ? "NO click!" : "click!"}
      </button>
      {/* 하이브리드~ */}
    </>);
}

=======
import { useState } from "react";

function BookState() {
  const [isButtonFlag, buttonSate] = useState<boolean>(false);
  const buttonHandling = () => {
    buttonSate(!isButtonFlag)
  }
  return (
    <>
      <button onClick={buttonHandling}>
        {isButtonFlag ? "NO click!" : "click!"}
      </button>
      {/* 하이브리드~ */}
    </>);
}

>>>>>>> af42582ca47e3cc0959f8e973bb4d20c04d32ef8
export default BookState;