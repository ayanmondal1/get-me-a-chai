import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <div className="flex justify-center items-center flex-col text-white h-[44vh] gap-4 px-5 md:px-0 text-xs md:text-base">
      <div className="font-bold md:text-5xl flex gap-2 justify-center items-center text-3xl">Buy Me A Chai <span><img className="invertImg" src="/tea.gif" alt="" width={80} /></span></div>
      <p className="text-center md:text-left">A crowdfunding platform for creators to found their projects.</p>
      <p className="text-center md:text-left">Get fund by your fans and followings.Start Now!</p>
      <div className="flex gap-5">
        <Link href={"/login"}>
        <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-full text-sm px-4 py-2.5 text-center leading-5">Start Now</button>
        </Link>
        <Link href={"/about"}>
        <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-full text-sm px-4 py-2.5 text-center leading-5">read More</button></Link>
      </div>
    </div>
      <div className="bg-white h-1 opacity-10"></div>
      <div className="text-white container mx-auto pb-32 pt-14 px-10">
        <h2 className="text-2xl font-bold text-center mb-14">Your Fans can buy you a chai</h2>
        <div className="flex gap-5 justify-around ">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/man.gif" alt="" />
            <p className="font-bold text-center">Fund yourself</p>
            <p className="text-center">Your fans are available for you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/coin.gif" alt="" />
            <p className="font-bold text-center">Fund yourself</p>
            <p className="text-center">Your fans are available for you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/group.gif" alt="" />
            <p className="font-bold text-center">Your Fans want to helpf</p>
            <p className="text-center">Your fans are available for you</p>
          </div>
          
        </div>
      </div>
      <div className="bg-white h-1 opacity-10"></div>
      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-center mb-14">Learn more about us</h2>
        {/* responsive youtube video embed */}
        <div className="w-[90%] h-[40vh] md:w-[50%] md:h-[40vh] lg:w-[50%] lg:h-[40vh] xl:w-[50%] xl:h-[40vh]">
        <iframe className="w-full h-full" src="https://www.youtube.com/embed/QtaorVNAwbI?si=thTh4_vqCLnjJ7Tl" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
        </div>
      </div>
    </>
  );
}
