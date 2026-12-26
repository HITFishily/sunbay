import {realm} from './realm.js'
import {shinobi} from './shinobi.js'
import {nba} from './nba.js'
import {wild} from './wild.js'
import {ki} from './ki.js'
import {hero} from './hero.js'
import {orbit} from './orbit.js'

export const themes={wild:'宝可梦',ki:'龙珠',hero:'漫威',orbit:'星球大战',realm:'中土世界',shinobi:'火影忍者',nba:'NBA球馆'}
export const crossover=[...wild,...ki,...hero,...orbit,...realm,...shinobi,...nba]
