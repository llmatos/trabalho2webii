import { Temporal } from "@js-temporal/polyfill";

export function logMiddleware(req, res, next) {
    const ip = req.ip;
    const method = req.method;
    const url = req.originalUrl;
    const timestamp = Temporal.Now.plainDateISO().toString();

    console.log(`[${timestamp}] ${ip} - ${method} ${url}`);

    const body = req.body;
    if (body && Object.keys(body).length > 0){
        const bodyParaLogar = {...body}
        if (bodyParaLogar.password) {
            bodyParaLogar.password = '********';
        }

        console.log(' Payload:', JSON.stringify(bodyParaLogar))
    }

    res.on('finish', () =>{
        const statusCode = res.statusCode;
        console.log(`[${timestamp}] out: ${ip} - ${method} ${url} - status: ${statusCode}`);
        
    })
    

    next()
}