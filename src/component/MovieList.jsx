import { useState } from "react"
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Modal from 'react-modal';
import YouTube from 'react-youtube';

const responsive = {
    superLargeDesktop: {
        breakpoint: { max: 4000, min: 3000 },
        items: 10,
    },
    desktop: {
        breakpoint: { max: 3000, min: 1200 },
        items: 6,
    },
    tablet: {
        breakpoint: { max: 1200, min: 600 },
        items: 4,
    },
    smallTablet: { // Tablet nhỏ / Điện thoại lớn (Thiết bị bạn muốn thêm)
        breakpoint: { max: 800, min: 600 }, // Từ 600px đến 800px
        items: 3, // Ví dụ: hiển thị 3 items
    },
    mobile: {
        breakpoint: { max: 600, min: 0 },
        items: 2,
    },
    smallMobile: {
        breakpoint: { max: 400, min: 0 },
        items: 1,
    },
};


const MovieList = ({ title, data }) => {

    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [trainerKey, setTrainerKey] = useState('');

    const opts = {
        height: '390',
        width: '640',
        playerVars: {
            // https://developers.google.com/youtube/player_parameters
            autoplay: 1,
        },
    };
    const handleTrainer = async (id) => {
        try {
            const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
                }
            };
            const res = await fetch(url, options);
            const data = await res.json();
            setTrainerKey(data.results[0].key);
            setModalIsOpen(true);
        } catch (error) {
            setModalIsOpen(false);
            console.log('Failed to fetch trailer data:', error);
        }
    }
    return (
        <div className="p-4 mb-4 ">
            <h2 className="text-white font-bold uppercase mb-4 my-4">{title}</h2>

            <Carousel responsive={responsive} className="flex flex-row items-center space-x-6">
                {data.length > 0 && data.map((item) => (
                    <div key={item.id} className="flex items-center w-[180px] h-[300px] space-x-4 relative group" onClick={() => handleTrainer(item.id)}>
                        <div className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out">
                            <div className="absolute top-0 left-0 w-full h-full bg-black/40" />
                            <img src={`${import.meta.env.VITE_IMG_URL}${item.poster_path}`} alt="temp" className="w-full h-full" />
                            <div className="absolute bottom-3 flex items-center justify-center w-full px-2">
                                <p className="text-white uppercase text-md">{item.title || item.original_title}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </Carousel>
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={() => setModalIsOpen(false)}
                style={{
                    overlay: {
                        position: 'fixed',
                        zIndex: 1000,
                    },
                    content: {
                        top: '50%',
                        left: '50%',
                        right: 'auto',
                        bottom: 'auto',
                        marginRight: '-50%',
                        transform: 'translate(-50%, -50%)',
                    },
                }}
                contentLabel="Movie Trailer Modal"
            >
                <YouTube videoId={trainerKey} opts={opts} />
            </Modal>
            <div >

            </div>
        </div>)
}
export default MovieList;