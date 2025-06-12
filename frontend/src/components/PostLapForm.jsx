function PostLapForm() {

    return(
        <div>
            <h1>PostLapForm</h1>
            <div id='userForm-container'>
                {/* form for creating or editing user, depending on isEdit */}
                <form id='userForm' >
                    <div className='input-section'>
                        <label htmlFor="name">Select track</label>
                        <input
                            type="text"
                            // value={user.name}
                            placeholder='Track'
                            // onChange={(e) => {setUser({...user, name: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="surname">Lap Time</label>
                        <input
                            type="surname"
                            // value={user.surname}
                            placeholder='mm:ss.fff'
                            // onChange={(e) => {setUser({...user, surname: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="email">Lap Type</label>
                        <input
                            type="email"
                            // value={user.email}
                            placeholder='Hotlap'
                            // onChange={(e) => {setUser({...user, email: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="hero">Car</label>
                        <input
                            type="text"
                            // value={user.hero}
                            placeholder='Car'
                            // onChange={(e) => {setUser({...user, hero: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="info">Url</label>
                        <input
                            type="text"
                            // value={user.info}
                            placeholder='www.youtube/roadragerracing.com'
                            // onChange={(e) => {setUser({...user, info: e.target.value})}}
                        />
                    </div>
                    <div>
                        <label htmlFor="custom-setup">Custom Setup</label>
                        <button>Yes</button>
                        <button>No</button>
                    </div>
                    <div className='input-section'>
                        <label htmlFor="password">Setup Specs</label>
                        <input
                            type="password"
                            // value={user.password}
                            placeholder='- Brake bias: 55%...'
                            // onChange={(e) => {setUser({...user, password: e.target.value})}}
                        />
                    </div>
                    <button className='btn btn-primary' type='submit'>Save</button>
                </form>
            </div>
        </div>
    )
}

export default PostLapForm