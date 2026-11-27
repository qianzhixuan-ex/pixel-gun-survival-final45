export const cooldowns=Object.freeze({flame:20,phase:28,shield:9,twin:10,gamahiro:10,sage:23,vampire:25,minato:30,engineer:35,double:35,ninja:20,gojo:18});
export function createCooldown(clock=()=>performance.now()){
 let until=0, duration=0;
 return {reset(){until=0;duration=0},activate(role){if(!cooldowns[role]||clock()<until)return false;duration=cooldowns[role]*1000;until=clock()+duration;return true},read(){const remaining=Math.max(0,until-clock());return {remaining,ratio:duration?remaining/duration:0}}};
}
