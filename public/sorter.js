let sort_index = true
let filter4fes = false
let filter4school = false
let filter4unique = false
let current_school_idx = ''

let filter4gimm = false

let current_gimmic_idx = ''


function applyFilters(idx = ''){
    let filtered = students;

    if(filter4fes){
        filtered = filtered.filter(el => el.fes === true);
    }
    if(filter4school){
        filtered = filtered.filter(el => el.bio.school.split('/').at(-1).split(' ')[0] === current_school_idx);
    }
    if(filter4unique){
        filtered = filtered.filter(el => el.uniqueItem.name != "")
    }
	if(filter4gimm){
		filtered = filtered.filter(el => el.skills.ex[0].content.includes(current_gimmic_idx)
            || el.skills.ex[0].values.additional_effect?.max.includes(current_gimmic_idx)
            || el.skills.basic[0].content.includes(current_gimmic_idx)
            || el.skills.enhance[0].content.includes(current_gimmic_idx)
            || el.skills.sub[0].content.includes(current_gimmic_idx)
            )
	}

    tag_ids = [];
    skill_ids = [];
    sig_ids = [];
    unique_ids = [];

    cells.innerHTML = '';
    main(filtered);
    eventer();
}
function filter_fes(idx){
    const buttons = document.querySelectorAll('.sorter-button.fes');
    buttons.forEach(btn => btn.classList.remove('active'));


    filter4fes = !filter4fes;

    if(filter4fes){
        if(window.event && window.event.currentTarget){
            window.event.currentTarget.classList.add('active');
        }
    }
    applyFilters();
}
function filter_school(idx){
    const buttons = document.querySelectorAll('.sorter-button.school');
    buttons.forEach(btn => btn.classList.remove('active'));


    if(current_school_idx === idx){
        filter4school = false;
        current_school_idx = "";
    }
    else{
        filter4school = true;
        current_school_idx = idx;

        if(window.event && window.event.currentTarget){
            window.event.currentTarget.classList.add('active');
        }
    }
    applyFilters();
}
function filter_uniqueItem(idx){
    const buttons = document.querySelectorAll('.sorter-button.uniqueItem');
    buttons.forEach(btn => btn.classList.remove('active'));


    if(current_school_idx === idx){
        filter4unique = false;
        current_school_idx = "";
    }
    else{
        filter4unique = true;
        current_school_idx = idx;

        if(window.event && window.event.currentTarget){
            window.event.currentTarget.classList.add('active');
        }
    }
    applyFilters();
}
function filter_gimm(idx){
    const buttons = document.querySelectorAll('.search-button.cc');
    buttons.forEach(btn => btn.classList.remove('active'));


    if(current_gimmic_idx === idx){
        filter4gimm = false;
        current_gimmic_idx = "";
    }
    else{
        filter4gimm = true;
        current_gimmic_idx = idx;

        if(window.event && window.event.currentTarget){
            window.event.currentTarget.classList.add('active');
        }
    }
    applyFilters();
}




function sorter(){
	function sort1(n){
		filtered.sort(function (a, b){
			var a_name = a.name.split(' ')[1]
			var b_name = b.name.split(' ')[1]

			if(a_name < b_name){return -n}
			if(a_name > b_name){return n}
			//else{return 0}
			else{
				if(a.variant === 'normal' && b.variant !== "normal"){return -1}
				if(a.variant !== 'normal' && b.variant === "normal"){return 1}
				else{
					if(a.variant < b.variant){return -n}
					if(a.variant > b.variant){return n}
					}
				}
			}
		)
	}

	if(sort_index){
		sort1(1)
		sort_index = false
	}else{
		sort1(-1)
		sort_index = true
	}

	cells.innerHTML = ''
	main(filtered)
	eventer()
}





/*
let filter4gimm = false
let current_gimm_ind = ''

function filter_gimm(idx){
    const buttons = document.querySelectorAll('.sorter-box.horror');
    buttons.forEach(btn => btn.classList.remove('active'));

	console.log("기절1")
    if(current_gimm_ind === idx){
        filter4gimm = false;
        current_gimm_ind = "";
    }
    else{
        filter4gimm = true;
        current_gimm_ind = idx;

        if(window.event && window.event.currentTarget){
            window.event.currentTarget.classList.add('active');
        }
    }
    applyFilters();

	console.log("기절2")
}
*/