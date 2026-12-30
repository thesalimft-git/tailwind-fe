export default function RegisterForm() {
    return (
        <div className='p-10'>
            <div className='border rounded-xl p-5 max-w-[500px] mx-auto'>
                <form action="">
                    <div className='my-7'>
                        <label className='capitalize block' for="">username</label>
                        <input className='border rounded-lg capitalize w-full p-1' placeholder="enter your username"type="text" />
                    </div>
                    <div className='my-7'>
                        <label className='capitalize block' for="">password</label>
                        <input className='border rounded-lg capitalize w-full p-1' placeholder="enter your password" type="text" />
                    </div>
                    
                    <div className='my-7'>
                        <label className='capitalize block' for="">confirm password</label>
                        <input className='border rounded-lg capitalize w-full p-1' placeholder="confirm your password" type="text" />
                    </div>
                    <div>
                        <button className='bg-blue-400 px-20 py-2 rounded-xl text-white capitalize text-lg font-bold w-full'>
                            register
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}