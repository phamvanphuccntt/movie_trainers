const MovieSearch = ({ title, data }) => {
     return (
        <>
            <div className="p-4 mb-4 ">
                <h2 className="text-white font-bold uppercase mb-4 my-4">{title}</h2>
                <div className="flex flex-row items-center space-x-6 grid grid-cols-6 gap-4">
                    {data && data.length > 0 && data.map((item) => (
                        <div key={item.id} className="flex items-center w-[180px] h-[300px] space-x-4 relative group" >
                            <div className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out">
                                <div className="absolute top-0 left-0 w-full h-full bg-black/40" />
                                <img src={`${import.meta.env.VITE_IMG_URL}${item.poster_path}`} alt="temp" className="w-full h-full" />
                                <div className="absolute bottom-3 flex items-center justify-center w-full px-2">
                                    <p className="text-white uppercase text-md">{item.title || item.original_title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* <Modal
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
                </Modal> */}
                <div >

                </div>
            </div>
        </>
    );
}

export default MovieSearch;