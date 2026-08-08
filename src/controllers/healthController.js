import { getHealthStatus } from "../services/healthService.js";

export function healthCheck(req, res) {

    const data = getHealthStatus();

    res.status(200).json(data);

}