(function () {
    'use strict';

    function start() {
        if (window.anti_dmca_plugin) {
            return;
        }

        window.anti_dmca_plugin = true;

        Object.defineProperty(window.lampa_settings, 'dcma', {
            configurable: true,
            get: function () { return false; },
            set: function () {}
        });

        var cub = Lampa.Api.sources.cub;
        var tmdb = Lampa.Api.sources.tmdb;
        var cubFull = cub.full;

        cub.full = function (params, oncomplete, onerror) {
            var fallback = function () {
                console.log('AntiDMCA', 'cub blocked, load from tmdb:', params.method, params.id);

                tmdb.full(params, oncomplete, onerror);
            };

            cubFull.call(cub, params, function (data) {
                if (!data || !data.movie || data.movie.blocked) {
                    fallback();
                } else {
                    oncomplete(data);
                }
            }, fallback);
        };
    }

    if (window.Lampa && Lampa.Api) {
        start();
    }
})();
