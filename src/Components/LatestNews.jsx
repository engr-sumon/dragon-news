import MarqueeModule from 'react-fast-marquee';

const Marquee = MarqueeModule.default;

const LatestNews = () => {
    return (
        <div className="flex items-center gap-1 w-11/12 mx-auto p-4 bg-dark-7">

            <p className="bg-secondary py-3 px-6 text-white text-xl" >Latest</p>
          <Marquee className="cursor-pointer font-semibold text-lg" pauseOnHover={true} speed={100} > Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur, reiciendis. </Marquee>
            
        </div>
    );
};

export default LatestNews;