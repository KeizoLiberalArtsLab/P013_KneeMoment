export const FORCE=600;
export function moment(kneeX,copX,joint='knee',force=FORCE){if(![kneeX,copX,force].every(Number.isFinite)||force<0)throw Error('位置が不正です');const signedArm=kneeX-copX;return{arm:Math.abs(signedArm),moment:force*Math.abs(signedArm),signedMoment:force*signedArm,direction:Math.abs(signedArm)<1e-8?'なし':(signedArm>0)===(joint!=='hip')?'伸展':'屈曲'};}

// Exact horizontal silhouette bounds from the foot SVG cubic curves.
export function copLimits(foot,origin,mPerUnit){return{min:(foot.x+foot.w*.06070110490792915-origin)*mPerUnit*100,max:(foot.x+foot.w*.9649400725316626-origin)*mPerUnit*100};}
export const clampCop=(value,limits)=>Math.max(limits.min,Math.min(limits.max,value));

export function stanceCopLimits(foot,origin,mPerUnit,kneeX){const limits=copLimits(foot,origin,mPerUnit);return{min:limits.min,max:Math.max(limits.min,Math.min(limits.max,kneeX*100))};}

export function jointCopLimits(hipX,kneeX){return{min:Math.min(hipX,kneeX)*100,max:Math.max(hipX,kneeX)*100};}

// Intersect the foot contact bounds with the interval between joint centers.
// If the intervals do not overlap, keep COP at the nearest foot boundary.
export function constrainedCopLimits(foot,origin,mPerUnit,hipX,kneeX){const footRange=copLimits(foot,origin,mPerUnit),jointRange=jointCopLimits(hipX,kneeX),min=Math.max(footRange.min,jointRange.min),max=Math.min(footRange.max,jointRange.max);if(min<=max)return{min,max};const nearest=clampCop((jointRange.min+jointRange.max)/2,footRange);return{min:nearest,max:nearest};}
