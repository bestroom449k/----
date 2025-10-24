import React, { useState, useEffect, useRef } from "react";
export default (props) => {
   const [isOn, setIsOn] = useState(false);
   const [currentTemp, setCurrentTemp] = useState(40);
   const alertShownAt90 = useRef(false);

   useEffect(() => {
      const interval = setInterval(() => {
         setCurrentTemp(prevTemp => {
            let newTemp = prevTemp;
            
            if (isOn) {
               newTemp = prevTemp + 1.2;
            } else {
               newTemp = prevTemp - 0.3;
            }

            // 90도 달성 시 경고 (한 번만)
            if (newTemp >= 90 && !alertShownAt90.current) {
               alert("⚠️ 경고: 온도가 90°C에 도달했습니다!");
               alertShownAt90.current = true;
            }

            // 90도 아래로 내려가면 경고 플래그 리셋
            if (newTemp < 90) {
               alertShownAt90.current = false;
            }

            // 100도 달성 시 강제 종료
            if (newTemp >= 100) {
               alert("🚨 위험: 온도가 100°C에 도달했습니다! 당신의 기기는 30분동안 잠깁니다.");
               setIsOn(false);
               return 100;
            }

            // 온도는 0도 이하로 내려가지 않음
            if (newTemp < 0) {
               return 0;
            }

            return Math.round(newTemp * 10) / 10; // 소수점 한 자리로 반올림
         });
      }, 1000); // 1초마다 업데이트

      return () => clearInterval(interval);
   }, [isOn]);

   const togglePower = () => {
      setIsOn(!isOn);
   };

   return (
      <div className="flex flex-col bg-white">
         <div className="flex flex-col items-start self-stretch bg-white rounded-[20px]">
            <div className="flex flex-col items-center self-stretch mb-[19px]" 
               style={{
                  background: "linear-gradient(180deg, #69A1EA, #526891)"
               }}>
               <img
                  src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a78b218b-5675-4869-aaf8-2cf0a98ef050"} 
                  className="w-[60px] h-[60px] mt-9 mb-4 rounded-[20px] object-fill"
               />
               <span className="text-white text-2xl font-bold mb-1.5" >
                  {"홍길동"}
               </span>
               <span className="text-white text-base font-bold mb-[18px]" >
                  {"상태 메시지가 여기서 생김"}
               </span>
            </div>
            
            {/* ON/OFF 토글 버튼 */}
            <div className="flex justify-center items-center self-stretch mb-5">
               <button 
                  className={`flex items-center justify-center text-white text-xl font-bold py-3 px-8 rounded-[15px] border-0 transition-all ${
                     isOn 
                        ? 'bg-[#FF3636] hover:bg-[#E02020]' 
                        : 'bg-[#4CAF50] hover:bg-[#45A049]'
                  }`}
                  onClick={togglePower}
               >
                  {isOn ? "🔴 OFF (가열중)" : "🟢 ON (냉각중)"}
               </button>
               <span className="ml-4 text-lg font-bold">
                  {isOn ? "📈 온도 상승 중 (+1.2°C/초)" : "📉 온도 하강 중 (-0.3°C/초)"}
               </span>
            </div>

            <div className="flex items-start self-stretch mb-[26px] mx-2.5 gap-[9px]">
               <div className="flex flex-1 flex-col">
                  <div className="self-stretch bg-white h-14 rounded-[20px]">
                  </div>
                  <button className="flex flex-col items-center self-stretch bg-[#F1F1F1] text-left py-1 mx-[7px] gap-2 rounded-[20px] border-0">
                     <span className={`text-lg font-bold ${
                        currentTemp >= 90 ? 'text-[#FF0000] animate-pulse' : 
                        currentTemp >= 70 ? 'text-[#FF6B00]' : 
                        'text-[#FF3636]'
                     }`}>
                        {currentTemp.toFixed(1)}°C
                     </span>
                     <span className="text-[#A9A9A9] text-base font-bold" >
                        {"현재 온도 (실시간)"}
                     </span>
                  </button>
               </div>
               <button className="flex flex-1 flex-col items-center bg-[#F1F1F1] text-left py-[5px] gap-2 rounded-[20px] border-0"
                  onClick={()=>alert("Pressed!")}>
                  <span className="text-[#FF3636] text-base font-bold" >
                     {"37°C"}
                  </span>
                  <span className="text-[#A9A9A9] text-base font-bold" >
                     {"평균 온도"}
                  </span>
               </button>
               <div className="flex-1">
                  <div className="self-stretch bg-[#F1F1F1] h-14 rounded-[20px]">
                  </div>
                  <div className="flex flex-col items-center self-stretch bg-white pb-2.5 mx-[7px] gap-2 rounded-[20px]">
                     <span className="text-white text-base font-bold" >
                        {"현재 온도"}
                     </span>
                     <span className="text-[#49FF58] text-base font-bold" >
                        {"40°C"}
                     </span>
                  </div>
               </div>
            </div>
            <div className="flex flex-col items-center self-stretch mb-[31px]">
               <div className="flex items-start gap-[53px]">
                  <button className="flex shrink-0 items-start bg-[#526891BF] text-left py-1 px-2.5 gap-2 rounded-[10px] border-0"
                     onClick={()=>alert("Pressed!")}>
                     <img
                        src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/39dc49f5-b87c-449c-aa01-091ca554c283"} 
                        className="w-[17px] h-5 rounded-[10px] object-fill"
                     />
                     <span className="text-white text-base font-bold" >
                        {"목표 설정"}
                     </span>
                  </button>
                  <button className="flex shrink-0 items-start bg-[#526891BF] text-left py-1 px-[7px] gap-1 rounded-[10px] border-0"
                     onClick={()=>alert("Pressed!")}>
                     <img
                        src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/92fcc56a-9967-420b-872d-1356ebce8ec0"} 
                        className="w-3 h-5 rounded-[10px] object-fill"
                     />
                     <span className="text-white text-base font-bold" >
                        {"임계치 설정"}
                     </span>
                  </button>
               </div>
            </div>
            <span className="text-black text-xl font-bold mb-1.5 ml-[15px]" >
               {"일주일간 온도 변화"}
            </span>
            <div className="flex flex-col items-center self-stretch bg-[#F1F1F1] mb-[35px] mx-[9px] rounded-[20px]">
               <span className="text-black text-base font-bold mt-[75px] mb-[116px]" >
                  {"여기에 차트를 만들어"}
               </span>
            </div>
            <span className="text-black text-xl font-bold mb-[9px] ml-[15px]" >
               {"아이템"}
            </span>
            <div className="flex items-start self-stretch bg-[#F1F1F1] py-[7px] px-2 mb-[45px] mx-[9px] rounded-[20px]">
               <div className="flex flex-col shrink-0 items-center pt-[11px] pb-[13px] px-[58px] mr-[7px] rounded-[20px]" 
                  style={{
                     background: "linear-gradient(180deg, #69A1EA, #526891)"
                  }}>
                  <img
                     src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/0b9463c8-b459-4116-97a9-4d43c97f9fc2"} 
                     className="w-[43px] h-[43px] mb-0.5 object-fill"
                  />
                  <span className="text-white text-base font-bold mb-1" >
                     {"에어컨"}
                  </span>
                  <span className="text-white text-base font-bold" >
                     {"1개"}
                  </span>
               </div>
               <div className="flex flex-col shrink-0 items-center pt-[11px] pb-[13px] px-7 mr-2 rounded-[20px]" 
                  style={{
                     background: "linear-gradient(180deg, #69A1EA, #526891)"
                  }}>
                  <img
                     src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1567bcc9-f469-4386-ab7c-b6b121572396"} 
                     className="w-[43px] h-[43px] mb-0.5 object-fill"
                  />
                  <span className="text-white text-base font-bold mb-1" >
                     {"쿨러"}
                  </span>
                  <span className="text-white text-base font-bold" >
                     {"1개"}
                  </span>
               </div>
               <div className="flex flex-col shrink-0 items-center pt-[11px] pb-[13px] px-7 rounded-[20px]" 
                  style={{
                     background: "linear-gradient(180deg, #69A1EA, #526891)"
                  }}>
                  <img
                     src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/20abde57-7df9-4c59-bece-6b00ee043ec2"} 
                     className="w-[43px] h-[43px] mb-0.5 object-fill"
                  />
                  <span className="text-white text-base font-bold mb-1" >
                     {"선풍기"}
                  </span>
                  <span className="text-white text-base font-bold" >
                     {"1개"}
                  </span>
               </div>
            </div>
            <div className="self-stretch bg-[#7C7C7C] h-[3px] mb-0.5 mx-[31px] rounded-sm">
            </div>
            <div className="flex justify-center items-center self-stretch bg-black py-0.5">
               <div className="flex flex-col shrink-0 items-start bg-[#00AEFFDE] pt-1.5 pb-[7px] px-[3px] mr-[29px] rounded-[10px] border-2 border-solid border-[#0936FF]">
                  <img
                     src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f09efa63-2668-46d1-8737-803abed71354"} 
                     className="w-[49px] h-[42px] rounded-[20px] object-fill"
                  />
               </div>
               <img
                  src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/e4e00acf-7e39-4534-adc5-89f3db40ba57"} 
                  className="w-[35px] h-[42px] mr-8 rounded-[20px] object-fill"
               />
               <img
                  src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f0d9e658-dc71-43b1-9a6b-20375e6bafe8"} 
                  className="w-10 h-[42px] mr-8 rounded-[20px] object-fill"
               />
               <img
                  src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/ecc5f978-b54c-49a6-82fa-ea1d2cc249f9"} 
                  className="w-[42px] h-[42px] mr-8 rounded-[20px] object-fill"
               />
               <img
                  src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/111ec481-9b59-489e-aec0-bb4b24065af3"} 
                  className="w-[41px] h-[42px] rounded-[20px] object-fill"
               />
            </div>
            <div className="self-stretch bg-black h-[34px] rounded-br-[20px] rounded-bl-[20px]">
            </div>
         </div>
      </div>
   )
}