import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Connection, ConnectionConfiguration, Request } from "tedious";

@Injectable()
export class SqlConnection
{
    private config: ConnectionConfiguration;

    constructor(private configService: ConfigService)
    {
        this.createConn();
    }

    private createConn()
    {
        const sqlServer = this.configService.get("DOCUMENTOR_SQL_SERVER");
        const sqlUser = this.configService.get("DOCUMENTOR_SQL_USER");
        const sqlPassword = this.configService.get("DOCUMENTOR_SQL_PASSWORD");
        const sqlDb = this.configService.get("DOCUMENTOR_SQL_DB");

        this.config = {
            server: sqlServer,  //update me
            authentication: {
                type: 'default',
                options: {
                    userName: sqlUser, //update me
                    password: sqlPassword  //update me
                }
            },
            options: {
                // If you are on Microsoft Azure, you need encryption:
                encrypt: true,
                database: sqlDb,
                trustServerCertificate: true,
                rowCollectionOnRequestCompletion: true
            }
        }
    }

    public executeSql(query: string) : Promise<unknown>
    {
        const conn = new Connection(this.config);

        return new Promise((resolve, reject) => {
            const req = new Request(query, (err: Error | null | undefined, rowCount: number | undefined, rows: any | undefined) => 
            {
                conn.close();

                if (err)
                {
                    return reject(err);
                }
                else
                {
                    return resolve(rows);
                }
            });

            conn.connect((err: Error | undefined) => 
            {
                if (err)
                {
                    Logger.error("SQL connect fail:");
                    Logger.error(err);
                    conn.close();
                }
                else
                {
                    Logger.log("SQL connect success");
                    Logger.log("executing query:");
                    Logger.log(query);
                    conn.execSql(req);
                }
            });
        });
    }
}