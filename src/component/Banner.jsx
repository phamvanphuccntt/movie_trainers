import IconRating from "../assets/rating.png";
import IconRatingHaft from "../assets/rating-half.png";
import ImgMovie from "../assets/temp-1.jpeg";
import IconPlay from "../assets/play-button.png";


const Banner = () => {
    return (
        
        <div className="sw-full h-[600px] bg-[image:var(--background-banner)] bg-cover bg-center bg-no-repeat relative">
            <div className="absolute w-full h-full m-0 bg-black/30" />
            <div className="w-full h-full flex items-center justify-center space-x-[30px] p-4 relative z-20">
                <div className="flex flex-col space-y-5 items-baseline w-[50%]">
                    <p className="text-white bg-gradient-to-r from-red-600 to-red-400 px-2 py-1">TV Show</p>
                    <div className="flex flex-col space-y-4">
                        <h2 className="text-white font-bold text-3xl">Nghe nói em thích tôi</h2>
                    </div>
                    <div className="flex flex-row items-center space-x-3">
                        <img className="w-8 h-8 object-cover" alt="" src={IconRating} />
                        <img className="w-8 h-8 object-cover" alt="" src={IconRating} />
                        <img className="w-8 h-8 object-cover" alt="" src={IconRating} />
                        <img className="w-8 h-8 object-cover" alt="" src={IconRating} />
                        <img className="w-8 h-8 object-cover" alt="" src={IconRatingHaft} />
                    </div>
                    <p className="text-white">
                        Lorem Ipsum is simply dummy text of the printing and typesetting
                        industry. Lorem Ipsum has been the standard dummy text ever
                        since the 1500s, when an unknown printer took a galley of type
                        and scrambled it to make a type specimen book. It has survived
                        not only five centuries, but also the leap into electronic
                        typesetting.
                    </p>
                    <div className="flex flex-row space-x-4 items-center">
                        <button className="bg-black text-white font-bold px-2 py-1 hover:bg-black/60 cursor-pointer">Chi tiết</button>
                        <button className="bg-red-600 text-white font-bold px-2 py-1 hover:bg-red-700 cursor-pointer">Xem phim</button>
                    </div>
                </div>

                <div className="md:w-[50%] w-full flex items-center justify-center">
                    <div className="w-[300px] h-[400px] relative group hover:cursor-pointer">
                        <div className="w-full h-full absolute flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
                            <img src={IconPlay} className="w-16 h-16" />
                        </div>
                        <img src={ImgMovie} className="object-cover w-full h-full" />
                    </div>
                </div>
            </div>
            <div className="absolute inset-0 z-10"></div>
        </div>
    )
}

export default Banner
