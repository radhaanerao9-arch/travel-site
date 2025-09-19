import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
    return (
        <div>
            <div ClassName="pnf"  >
                <div ClassName="pnf-title"
                >
                    <h1>404</h1>
                    <h2>opps....! Page not found</h2>
                    
                </div>
                <Link to="/">Back to Home</Link>
            </div>

        </div>
    )
}

export default PageNotFound;
