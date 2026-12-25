export const errorMiddleWare = (error, _req, res, _next) => {
console.error(error)
res.status(error.statusCode || 500).json({
    success:false,
    message:error.message || 'internal server error',
    ...(process.env.NODE_ENV === "development"?{stack:error.stack}:{})
})

};
