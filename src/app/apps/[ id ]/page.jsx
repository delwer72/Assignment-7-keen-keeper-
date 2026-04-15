import React from 'react';

const appDetailsPage = async ({params}) => {
    const {id} = await params;
    console.log ( id,"id");

    return (
        <div>
            this is apps details page
        </div>
    );
};

export default appDetailsPage;
