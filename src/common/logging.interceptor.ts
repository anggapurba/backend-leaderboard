import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { writeLog } from './logger';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();
    const clientIp = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const method = req.method;
    const url = req.url;
    const now = Date.now();
    console.log(
      `[${new Date().toISOString()}] ip: ${clientIp}, Method: ${method}, URL: ${url}, Status: ${res.statusCode}`,
    );
    writeLog(
      `[${new Date().toISOString()}] ip: ${clientIp}, Method: ${method}, URL: ${url}, Status: ${res.statusCode}`,
    );
    return next.handle().pipe(
      tap(() => {
        console.log(
          `[${new Date().toISOString()}] ip: ${clientIp}, Method: ${method}, URL: ${url}, Status: ${res.statusCode}, Response Time: ${Date.now() - now}ms`,
        );
      }),
    );
  }
}