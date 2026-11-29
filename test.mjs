import assert from'node:assert/strict';import{FORCE,moment}from'./physics.js';assert.equal(FORCE,600);assert.equal(moment(.03,0).moment,18);assert.equal(moment(.06,0).moment,36);assert.equal(moment(.1,.1).moment,0);assert.equal(moment(0,.03).direction,'屈曲');assert.equal(moment(.03,0).direction,'伸展');console.log('600 N moment calculation, zero lever arm and direction reversal passed.');

const {copLimits,clampCop}=await import("./physics.js");const {readFileSync}=await import("node:fs");const poses=JSON.parse(readFileSync(new URL("./poses.json",import.meta.url)));for(const pose of poses){const foot=pose[3],origin=0,scale=.26/foot.w,limits=copLimits(foot,origin,scale);assert.ok(limits.min<limits.max);assert.equal(clampCop(-100,limits),limits.min);assert.equal(clampCop(100,limits),limits.max);for(const value of [-100,-8,0,18,100]){const cop=clampCop(value,limits),x=origin+cop/100/scale;assert.ok(x>=foot.x+foot.w*.06070110490792915-1e-10);assert.ok(x<=foot.x+foot.w*.9649400725316626+1e-10);}}console.log("COP stays inside heel/toe silhouette bounds for each posture.");

const {stanceCopLimits}=await import("./physics.js");for(const kneeX of [0,.03,.06,.2]){const limits=stanceCopLimits(poses[0][3],0,.26/poses[0][3].w,kneeX);assert.ok(limits.max<=kneeX*100+1e-10);assert.ok(limits.max<=copLimits(poses[0][3],0,.26/poses[0][3].w).max+1e-10);assert.ok(clampCop(100,limits)<=kneeX*100+1e-10);}console.log("COP cannot move anterior to the knee or beyond the toe.");

assert.equal(moment(0,.03,"hip").moment,18);assert.equal(moment(0,.03,"hip").direction,"伸展");assert.equal(moment(.03,0,"hip").direction,"屈曲");console.log("Hip moment magnitude and anatomical direction passed.");

const {jointCopLimits}=await import("./physics.js");assert.deepEqual(jointCopLimits(-.05,.2),{min:-5,max:20});assert.deepEqual(jointCopLimits(0,0),{min:0,max:0});assert.equal(clampCop(30,jointCopLimits(-.05,.2)),20);assert.equal(clampCop(-10,jointCopLimits(-.05,.2)),-5);console.log("COP stays between hip and knee centers, including standing zero range.");

const {constrainedCopLimits}=await import('./physics.js');
const foot=poses[2][3],scale=.26/foot.w,footRange=copLimits(foot,0,scale);
for(const [hip,knee] of [[-.25,.11],[-.03,.04],[0,0]]){const limits=constrainedCopLimits(foot,0,scale,hip,knee);assert.ok(limits.min>=footRange.min-1e-10);assert.ok(limits.max<=footRange.max+1e-10);assert.ok(limits.min>=Math.min(hip,knee)*100-1e-10);assert.ok(limits.max<=Math.max(hip,knee)*100+1e-10);for(const v of [-100,0,100])assert.ok(clampCop(v,limits)>=limits.min&&clampCop(v,limits)<=limits.max);}
assert.equal(constrainedCopLimits(foot,0,scale,-.25,.11).max,11);
console.log('Combined foot and joint COP constraints passed.');

assert.equal(moment(.1,0,'knee',300).moment,30);assert.equal(moment(.1,0,'hip',1000).moment,100);assert.equal(moment(.1,0,'knee',0).moment,0);assert.throws(()=>moment(.1,0,'knee',-1));console.log('Adjustable force scales hip and knee moments correctly.');
