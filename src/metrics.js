const metrics = {
    startedAt: Date.now(),
    requests: new Map(),
    durationMs: new Map(),
    activeRequests: 0,
};

function routeLabel(req) {
    if (req.route && req.route.path) {
        return `${req.baseUrl}${req.route.path === '/' ? '' : req.route.path}`;
    }

    return req.path || 'unknown';
}

function increment(map, key, amount = 1) {
    map.set(key, (map.get(key) || 0) + amount);
}

function metricsMiddleware(req, res, next) {
    const start = process.hrtime.bigint();
    metrics.activeRequests++;

    res.on('finish', () => {
        metrics.activeRequests--;
        const elapsedMs = Number(process.hrtime.bigint() - start) / 1_000_000;
        const label = `${req.method}|${routeLabel(req)}|${res.statusCode}`;

        increment(metrics.requests, label);
        increment(metrics.durationMs, label, elapsedMs);
    });

    next();
}

function metricsText() {
    const lines = [
        '# HELP app_uptime_seconds Tiempo que lleva ejecutandose la API.',
        '# TYPE app_uptime_seconds gauge',
        `app_uptime_seconds ${Math.floor((Date.now() - metrics.startedAt) / 1000)}`,
        '# HELP http_requests_active Peticiones HTTP que se estan procesando en este momento.',
        '# TYPE http_requests_active gauge',
        `http_requests_active ${metrics.activeRequests}`,
        '# HELP http_requests_total Total de peticiones HTTP recibidas.',
        '# TYPE http_requests_total counter',
    ];

    for (const [label, value] of metrics.requests.entries()) {
        const [method, route, status] = label.split('|');
        lines.push(`http_requests_total{method="${method}",route="${route}",status="${status}"} ${value}`);
    }

    lines.push(
        '# HELP http_request_duration_seconds_sum Suma de duraciones de peticiones HTTP.',
        '# TYPE http_request_duration_seconds_sum counter',
    );

    for (const [label, value] of metrics.durationMs.entries()) {
        const [method, route, status] = label.split('|');
        lines.push(`http_request_duration_seconds_sum{method="${method}",route="${route}",status="${status}"} ${(value / 1000).toFixed(6)}`);
    }

    lines.push(
        '# HELP http_request_duration_seconds_count Cantidad de duraciones registradas.',
        '# TYPE http_request_duration_seconds_count counter',
    );

    for (const [label, value] of metrics.requests.entries()) {
        const [method, route, status] = label.split('|');
        lines.push(`http_request_duration_seconds_count{method="${method}",route="${route}",status="${status}"} ${value}`);
    }

    return `${lines.join('\n')}\n`;
}

module.exports = {
    metricsMiddleware,
    metricsText,
};
