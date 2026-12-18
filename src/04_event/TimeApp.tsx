import { useEffect, useState } from "react";

export default function TimeApp() {
  const [message, setMessage] = useState("");
  const [timeData, setTimeData] = useState("");

  useEffect(() => {
    setMessage("시간 변경")
    const updateTime = () => {
      setTimeData(new Date().toLocaleTimeString())
    }
    updateTime();
    setInterval(updateTime, 1000);
  }, []);




  return (
    <>
      <h1>현재 시간- server Data로 변경할 예정</h1>
      <h2>{message}</h2>
      <h3>{timeData}</h3>
    </>
  );
}