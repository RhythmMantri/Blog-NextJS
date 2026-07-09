const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

module.exports = (phase) => {

    if (phase === PHASE_DEVELOPMENT_SERVER) {
        return {
            env: {
                mongodb_username: 'mantrirhythm_db_user',
                mongodb_password: 'A9bVGwiVAWZdEvRh',
                mongodb_cluster: 'cluster0',
                mongodb_database: 'Blog-site',
            }
        }
    }

    return {
        env: {
            mongodb_username: 'mantrirhythm_db_user',
            mongodb_password: 'A9bVGwiVAWZdEvRh',
            mongodb_cluster: 'cluster0',
            mongodb_database: 'Blog-site',
        },
    }

};