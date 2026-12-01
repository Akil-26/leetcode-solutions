/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
var mergeKLists = function(lists) {
    if(!lists || lists.length === 0){
        return null
    }
    return divide(lists,0,lists.length-1)
};
function divide(lists,l,r){
    if (l > r){
        return null;
    }
    if (l === r){
        return lists[r];
    }

    const mid = Math.floor(l+(r-l)/2);
    const left = divide(lists,l,mid);
    const right = divide(lists,mid + 1,r);

    return conquer(left,right)
}

function conquer(list1,list2){
    const dummy = new ListNode(0);
    var curr = dummy

    while (list1 && list2){
        if (list1.val < list2.val){
            curr.next = list1;
            list1 = list1.next;
        }else{
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }
    curr.next = list1 ? list1 : list2;
    return dummy.next
}