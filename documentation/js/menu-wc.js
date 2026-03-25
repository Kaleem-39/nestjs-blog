'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">nestjs-intro documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' : 'data-bs-target="#xs-controllers-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' :
                                            'id="xs-controllers-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' : 'data-bs-target="#xs-injectables-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' :
                                        'id="xs-injectables-links-module-AppModule-a5c3c2199a866cd8f5493bd5f6da9b399c568400a6ae479ae774bd83cff5548f8cee778451600c6f686512621b7f3627d109c6514b87408a3361934ffed9fb39"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' :
                                            'id="xs-controllers-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' :
                                        'id="xs-injectables-links-module-AuthModule-3084c7324e5cbcc26ccc7753502914dcefb79caa39a157a0b19fef6917883170c3c91f4cbc143850c722472e83619139fd52b2e66de5767d53df29dc9393ece3"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' :
                                            'id="xs-controllers-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' :
                                        'id="xs-injectables-links-module-PostsModule-04fa4f634145a8cd4299c4e775ec3820236215ee79698386ae1918ad7f362272363bb9bf676f87b259a39c0b1730f8e40a5f3f58ea4133e4c87a897982ca8bde"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' :
                                            'id="xs-controllers-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' :
                                        'id="xs-injectables-links-module-UsersModule-86f50d28999f8c0e584bef44b90a5bd24654b16793114eeec9c715eb92f0fa932d579df0071a6546b31be73647b9e892cd995fba979c7788d92fe4d840da866c"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/AppController.html" data-type="entity-link" >AppController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/AuthController.html" data-type="entity-link" >AuthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/PostsController.html" data-type="entity-link" >PostsController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UsersController.html" data-type="entity-link" >UsersController</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostMetaOptionsDto.html" data-type="entity-link" >CreatePostMetaOptionsDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetUsersParamDto.html" data-type="entity-link" >GetUsersParamDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchPostDto.html" data-type="entity-link" >PatchPostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchUserDto.html" data-type="entity-link" >PatchUserDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AppService.html" data-type="entity-link" >AppService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PostsService.html" data-type="entity-link" >PostsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UsersService.html" data-type="entity-link" >UsersService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});