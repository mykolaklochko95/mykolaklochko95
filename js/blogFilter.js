// Blog Item Filter

const filterContainer = document.querySelector('.blog-filter'),
    filterBtns = filterContainer.children,
    totalFilterBtn = filterBtns.length,
    blogItems = document.querySelectorAll('.blog-item'),
    totalBlogItem = blogItems.length;
    
    for (let i = 0; i < totalFilterBtn; i++) {
        filterBtns[i].addEventListener("click", function(){
            console.log(filterBtns[i]);
            filterContainer.querySelector('.active').classList.remove('active');
            this.classList.add("active");

            const filterValue = this.getAttribute('data-filter');
            for (let k = 0; k < totalBlogItem; k++) {
                if (filterValue === blogItems[k].getAttribute('data-category')) {
                    blogItems[k].classList.remove('hide');
                    blogItems[k].classList.add('show');
                } else{
                    blogItems[k].classList.remove('show');
                    blogItems[k].classList.add('hide');
                }
                if (filterValue === 'all') {
                    blogItems[k].classList.remove('hide');
                    blogItems[k].classList.add('show');
                }
            }
        });
    }