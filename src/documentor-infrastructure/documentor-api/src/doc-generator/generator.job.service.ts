import { GeneratorJob } from './generator.job';

export class GeneratorJobService {
  private _jobCurrent: GeneratorJob | undefined;

  constructor() {}

  public get jobCurrent(): GeneratorJob | undefined {
    return this._jobCurrent;
  }
  public set jobCurrent(v: GeneratorJob | undefined) {
    this._jobCurrent = v;
  }
}
