import axios from "axios";
import { useEffect, useState } from "react";
interface MessageVO {
  message?: string;
}

export default function TimeApp() {
  const [message, setMessage] = useState("");
  const [timeData, setTimeData] = useState("");
  const [messageVO, setMessageVo] = useState<MessageVO>({});
  useEffect(() => {
    // setMessageVo({ message: "simple" });
    axios.get("http://192.168.0.14:8881/simple")
      .then(response => {
        setMessageVo(response.data);
      })
      .catch(error => console.error("서버 연결 실패", error))
  });


  useEffect(() => {
    setMessage("시간 변경")
    const updateTime = () => {
      setTimeData(new Date().toLocaleTimeString());
    }
    updateTime();
    setInterval(updateTime, 1000);
  }, []);




  return (
    <>
      <h1>현재 시간- server Data로 변경할 예정</h1>
      <h2>{message}</h2>
      <h3>{timeData}</h3>
      <h4>{messageVO.message}</h4>
    </>
  );
}