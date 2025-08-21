const { createProxyMiddleware } = require('http-proxy-middleware');
// module.exports = function (app) {
//     app.use(
//         '/demo-editor',
//         createProxyMiddleware({
//             target: 'http://172.16.0.18:9000',
//             changeOrigin: true,
//         })
//     );
// };

module.exports = function (app) {
    app.use(
        '/ck-itba',
        createProxyMiddleware({
            target: 'http://localhost:9090',
            changeOrigin: true,
        })
    );
};
