import errorApp from '../../assets/App-Error.png';
const ErrorApp = () => {
    return (
        <div>
            <div className=" items-center text-center">
                <div className="w-full flex justify-center items-center mt-10">
                    <img className='' src={errorApp} alt="" />
                </div>
                <h3 className=' text-4xl font-semibold mt-10'>OPPS!! APP NOT FOUND</h3>
                <p className='text -xl text-gray-500 my-5'>The App you are requesting is not found on our system.  please try another apps</p>
                <button className='btn bg-gradient-to-l from-[#9f62f2] to-[#632ee3] text-white '>Go Back!</button>
            </div>
        </div>
    );
};

export default ErrorApp;