export default function SignUp() {
    return (
        <div>
            <h1 style={{ textAlign: 'center' }}>SignUp</h1>
            <form>
                <div style={{ textAlign: 'center'}}>
                    <input type="email" 
                        placeholder="Email" required 
                        style={{ width: '30%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginBottom: '10px'} } /><br />
                    <input type="password" 
                        placeholder="Password" required 
                        style={{ width: '30%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginBottom: '10px'}} /><br />
                    <button type="submit" style={{
                        width: '10%',
                        padding: '10px',
                        backgroundColor: '#0a95ff',
                        color: '#fff',
                        borderRadius: '4px',
                        border: 'none',
                        cursor: 'pointer'
                    }}>SignUp</button>
                </div>
            </form>
        </div>
    );
}