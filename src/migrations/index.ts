import * as migration_20261124_103657_init from './20261124_103657_init';
import * as migration_20261125_081916_certificates from './20261125_081916_certificates';
import * as migration_20261130_120235_certificate_verifications from './20261130_120235_certificate_verifications';
import * as migration_20261201_120552_modules from './20261201_120552_modules';
import * as migration_20261201_123118_exercises from './20261201_123118_exercises';
import * as migration_20261201_133149_module3 from './20261201_133149_module3';
import * as migration_20261205_112634_gophish from './20261205_112634_gophish';
import * as migration_20261205_121541_gophish_notified_kind from './20261205_121541_gophish_notified_kind';
import * as migration_20261222_144749_gdpr_module from './20261222_144749_gdpr_module';

export const migrations = [
  {
    up: migration_20261124_103657_init.up,
    down: migration_20261124_103657_init.down,
    name: '20261124_103657_init',
  },
  {
    up: migration_20261125_081916_certificates.up,
    down: migration_20261125_081916_certificates.down,
    name: '20261125_081916_certificates',
  },
  {
    up: migration_20261130_120235_certificate_verifications.up,
    down: migration_20261130_120235_certificate_verifications.down,
    name: '20261130_120235_certificate_verifications',
  },
  {
    up: migration_20261201_120552_modules.up,
    down: migration_20261201_120552_modules.down,
    name: '20261201_120552_modules',
  },
  {
    up: migration_20261201_123118_exercises.up,
    down: migration_20261201_123118_exercises.down,
    name: '20261201_123118_exercises',
  },
  {
    up: migration_20261201_133149_module3.up,
    down: migration_20261201_133149_module3.down,
    name: '20261201_133149_module3',
  },
  {
    up: migration_20261205_112634_gophish.up,
    down: migration_20261205_112634_gophish.down,
    name: '20261205_112634_gophish',
  },
  {
    up: migration_20261205_121541_gophish_notified_kind.up,
    down: migration_20261205_121541_gophish_notified_kind.down,
    name: '20261205_121541_gophish_notified_kind',
  },
  {
    up: migration_20261222_144749_gdpr_module.up,
    down: migration_20261222_144749_gdpr_module.down,
    name: '20261222_144749_gdpr_module'
  },
];
