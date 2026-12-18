<<<<<<< HEAD
    let id = document.querySelector('#username');
    let password = document.querySelector('#password');
document.querySelector('#login').addEventListener('click', ()=>{
        let id = document.querySelector('#username');
        let password = document.querySelector('#password');
    // 수정 전 로그인 요청
    // axios.post('http://127.0.0.1:8881/login',{username:id.value, password:password})
    axios.post('http://127.0.0.1:8881/login',{username:id.value, password:password.value})
        .then(response=>{
            // 유지 -  1. SPA(메모리) 2. 쿠키(server에서 헤더로 넘겼기때문에 내가 못해!) 3.다른 저장소 (보안이 중요하다고 생각했어 브라우저가 꺼지면 사라지면 좋겠어! >> session storege)
            sessionStorage.__au__=(response.headers.authorization);
            // localStorage.__au__=(response.headers.authorization);
        })
        .catch(error=>{
                console.error(error);
                // 메세시창으로 회원 로그인 유도
                alert("로그인 실패");
                //alret은 멈춰있기때문에 모달창으로 뜨면 뒤에ㅣ꺼가 돌아간다...
            }
        )
        .finally(()=>{
                console.log("서버 왔다갔다 완료~");
                id.value = "";
                password.value = "";
                // 이거 비워야함 왜냐? spa로 갈거니카. 이게 남아있으면 안됨
            }
        );
})

    function userCheckHandling(){
        axios.get('http://127.0.0.1:8881/user',{headers:{
            Authorization : sessionStorage.__au__
            }})
            .then(response=>{
                console.log("서버 왔다갔다~ "+response);
                document.querySelector("#message").innerHTML = response.data;
            })
            .catch(error=>{
                    console.error(error);
                    // 메세시창으로 회원 로그인 유도
                    alert("회원 로그인입니다");
                    //alret은 멈춰있기때문에 모달창으로 뜨면 뒤에ㅣ꺼가 돌아간다...
                }
            )
            .finally(()=>{
                console.log("서버 왔다갔다 완료~");
                }
            );
    }

    document.querySelector('#userCheck').addEventListener("click", userCheckHandling);

    // document.querySelector('#login').addEventListener('click', login);
    //
    // async function login() {
    //     let id = document.querySelector('#username').value;
    //     let password = document.querySelector('#password').value;
    //
    //     const response = await axios.post('http://127.0.0.1:8881/user', {
    //         username: id,
    //         password: password
    //     });
    //
    //     console.log(response.data);
    // }
=======
    let id = document.querySelector('#username');
    let password = document.querySelector('#password');
document.querySelector('#login').addEventListener('click', ()=>{
        let id = document.querySelector('#username');
        let password = document.querySelector('#password');
    // 수정 전 로그인 요청
    // axios.post('http://127.0.0.1:8881/login',{username:id.value, password:password})
    axios.post('http://127.0.0.1:8881/login',{username:id.value, password:password.value})
        .then(response=>{
            // 유지 -  1. SPA(메모리) 2. 쿠키(server에서 헤더로 넘겼기때문에 내가 못해!) 3.다른 저장소 (보안이 중요하다고 생각했어 브라우저가 꺼지면 사라지면 좋겠어! >> session storege)
            sessionStorage.__au__=(response.headers.authorization);
            // localStorage.__au__=(response.headers.authorization);
        })
        .catch(error=>{
                console.error(error);
                // 메세시창으로 회원 로그인 유도
                alert("로그인 실패");
                //alret은 멈춰있기때문에 모달창으로 뜨면 뒤에ㅣ꺼가 돌아간다...
            }
        )
        .finally(()=>{
                console.log("서버 왔다갔다 완료~");
                id.value = "";
                password.value = "";
                // 이거 비워야함 왜냐? spa로 갈거니카. 이게 남아있으면 안됨
            }
        );
})

    function userCheckHandling(){
        axios.get('http://127.0.0.1:8881/user',{headers:{
            Authorization : sessionStorage.__au__
            }})
            .then(response=>{
                console.log("서버 왔다갔다~ "+response);
                document.querySelector("#message").innerHTML = response.data;
            })
            .catch(error=>{
                    console.error(error);
                    // 메세시창으로 회원 로그인 유도
                    alert("회원 로그인입니다");
                    //alret은 멈춰있기때문에 모달창으로 뜨면 뒤에ㅣ꺼가 돌아간다...
                }
            )
            .finally(()=>{
                console.log("서버 왔다갔다 완료~");
                }
            );
    }

    document.querySelector('#userCheck').addEventListener("click", userCheckHandling);

    // document.querySelector('#login').addEventListener('click', login);
    //
    // async function login() {
    //     let id = document.querySelector('#username').value;
    //     let password = document.querySelector('#password').value;
    //
    //     const response = await axios.post('http://127.0.0.1:8881/user', {
    //         username: id,
    //         password: password
    //     });
    //
    //     console.log(response.data);
    // }
>>>>>>> af42582ca47e3cc0959f8e973bb4d20c04d32ef8
