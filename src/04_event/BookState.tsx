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

export default BookState;