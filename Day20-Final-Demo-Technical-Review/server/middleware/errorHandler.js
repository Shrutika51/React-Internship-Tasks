const errorHandler = (err, req, res, next) => {
    console.error(err.message);

    if (err.code === '23505') {
        return res.status(409).json({
            message: 'Email already exists'
        });
    }

    res.status(500).json({
        message: 'Internal server error'
    });
};

module.exports = errorHandler;